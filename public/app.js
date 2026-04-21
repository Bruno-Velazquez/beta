const $ = (id) => document.getElementById(id);

const apiBase = "/api/usuarios";

function showMsg(text, kind = "info") {
  const el = $("createMsg");
  el.textContent = text ?? "";
  el.style.color =
    kind === "error" ? "var(--danger)" : kind === "ok" ? "var(--primary)" : "var(--muted)";
}

async function apiFetch(path, options) {
  const res = await fetch(path, {
    headers: { "Content-Type": "application/json", ...(options?.headers ?? {}) },
    ...options,
  });

  if (res.status === 204) return { ok: true, data: null };
  const isJson = (res.headers.get("content-type") || "").includes("application/json");
  const data = isJson ? await res.json().catch(() => null) : await res.text().catch(() => null);

  if (!res.ok) {
    const message = typeof data === "string" ? data : data?.error || "Error";
    throw new Error(message);
  }
  return { ok: true, data };
}

function renderUsuarios(usuarios) {
  const tbody = $("usuariosTbody");
  tbody.innerHTML = "";

  if (!usuarios.length) {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td colspan="5" class="muted">No hay usuarios todavía.</td>`;
    tbody.appendChild(tr);
    return;
  }

  for (const u of usuarios) {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${u.id}</td>
      <td>${escapeHtml(u.nombre ?? "")}</td>
      <td>${escapeHtml(u.email ?? "")}</td>
      <td>${u.edad ?? ""}</td>
      <td>
        <div class="actions">
          <button class="btn small" data-action="edit" data-id="${u.id}">Editar</button>
          <button class="btn danger small" data-action="delete" data-id="${u.id}">Eliminar</button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  }
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

async function refresh() {
  const { data } = await apiFetch(apiBase, { method: "GET" });
  renderUsuarios(Array.isArray(data) ? data : []);
}

async function createUsuario(e) {
  e.preventDefault();
  showMsg("");

  const form = e.currentTarget;
  const fd = new FormData(form);

  const nombre = String(fd.get("nombre") || "").trim();
  const email = String(fd.get("email") || "").trim();
  const edadRaw = String(fd.get("edad") || "").trim();
  const edad = edadRaw === "" ? undefined : Number(edadRaw);

  const body = { nombre, email, ...(edad === undefined ? {} : { edad }) };

  try {
    await apiFetch(apiBase, { method: "POST", body: JSON.stringify(body) });
    form.reset();
    showMsg("Usuario creado.", "ok");
    await refresh();
  } catch (err) {
    showMsg(err?.message || "Error creando usuario", "error");
  }
}

async function onTableClick(e) {
  const btn = e.target?.closest("button[data-action]");
  if (!btn) return;

  const id = Number(btn.getAttribute("data-id"));
  const action = btn.getAttribute("data-action");

  if (!Number.isInteger(id)) return;

  if (action === "delete") {
    const ok = confirm(`¿Eliminar usuario #${id}?`);
    if (!ok) return;
    try {
      await apiFetch(`${apiBase}/${id}`, { method: "DELETE" });
      await refresh();
    } catch (err) {
      alert(err?.message || "Error eliminando");
    }
    return;
  }

  if (action === "edit") {
    try {
      const { data: current } = await apiFetch(`${apiBase}/${id}`, { method: "GET" });
      const nombre = prompt("Nombre:", current?.nombre ?? "");
      if (nombre === null) return;
      const email = prompt("Email:", current?.email ?? "");
      if (email === null) return;
      const edadStr = prompt("Edad (vacío = null):", current?.edad ?? "");
      if (edadStr === null) return;

      const payload = {
        nombre: String(nombre).trim(),
        email: String(email).trim(),
        edad: String(edadStr).trim() === "" ? null : Number(String(edadStr).trim()),
      };

      await apiFetch(`${apiBase}/${id}`, { method: "PUT", body: JSON.stringify(payload) });
      await refresh();
    } catch (err) {
      alert(err?.message || "Error editando");
    }
  }
}

window.addEventListener("DOMContentLoaded", async () => {
  $("createForm").addEventListener("submit", createUsuario);
  $("refreshBtn").addEventListener("click", () => refresh());
  $("usuariosTbody").addEventListener("click", onTableClick);

  try {
    await refresh();
  } catch (err) {
    showMsg("No pude conectar con el backend. Asegúrate de correr `npm run dev`.", "error");
  }
});

