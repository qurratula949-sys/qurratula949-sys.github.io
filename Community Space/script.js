
/* =========================================
   COMMUNITY SPACE - JAVASCRIPT
   ========================================= */

// 1. MASUKKAN KONFIGURASI DI SINI

const CONFIG = {
  SUPABASE_URL: "MASUKKAN_SUPABASE_PROJECT_URL",
  SUPABASE_KEY: "MASUKKAN_SUPABASE_PUBLISHABLE_KEY",
  ADMIN_UID: "MASUKKAN_UID_ADMIN",

  EMAILJS_PUBLIC_KEY: "SMz2c_2tsUzmiV1Y5",
  EMAILJS_SERVICE_ID: "service_sd6n3xk",
  EMAILJS_TEMPLATE_ID: "template_dcp67vg"
};

  // UID admin dari Supabase Authentication
  ADMIN_UID: "MASUKKAN_UID_ADMIN",

  EMAILJS_PUBLIC_KEY: "MASUKKAN_EMAILJS_PUBLIC_KEY",
  EMAILJS_SERVICE_ID: "MASUKKAN_EMAILJS_SERVICE_ID",
  EMAILJS_TEMPLATE_ID: "MASUKKAN_EMAILJS_TEMPLATE_ID"
};

const configuredSupabase =
  CONFIG.SUPABASE_URL.startsWith("https://") &&
  !CONFIG.SUPABASE_URL.includes("MASUKKAN_") &&
  CONFIG.SUPABASE_KEY &&
  !CONFIG.SUPABASE_KEY.includes("MASUKKAN_");

const db = configuredSupabase
  ? window.supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_KEY)
  : null;

let currentUser = null;
let currentConversation = null;
let isAdmin = false;

const $ = id => document.getElementById(id);

function status(id, message, error = false) {
  const el = $(id);
  if (!el) return;
  el.textContent = message;
  el.style.color = error ? "#c45b6b" : "#8872c5";
}

function safeText(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function formatDate(value) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("id-ID", {
    day: "numeric", month: "short", year: "numeric"
  });
}

function unavailableMessage() {
  return "Hubungkan Supabase terlebih dahulu pada bagian CONFIG di script.js.";
}

// 2. NAVIGATION
$("menuToggle").addEventListener("click", () => {
  $("navMenu").classList.toggle("open");
});

document.querySelectorAll("#navMenu a").forEach(link => {
  link.addEventListener("click", () => $("navMenu").classList.remove("open"));
});

$("year").textContent = new Date().getFullYear();

// 3. CONTACT FORM - EMAILJS
const emailConfigured =
  CONFIG.EMAILJS_PUBLIC_KEY &&
  !CONFIG.EMAILJS_PUBLIC_KEY.includes("MASUKKAN_") &&
  CONFIG.EMAILJS_SERVICE_ID &&
  !CONFIG.EMAILJS_SERVICE_ID.includes("MASUKKAN_") &&
  CONFIG.EMAILJS_TEMPLATE_ID &&
  !CONFIG.EMAILJS_TEMPLATE_ID.includes("MASUKKAN_");

if (emailConfigured && window.emailjs) {
  emailjs.init({ publicKey: CONFIG.EMAILJS_PUBLIC_KEY });
}

$("contactForm").addEventListener("submit", async event => {
  event.preventDefault();

  if (!emailConfigured || !window.emailjs) {
    status("contactStatus", "EmailJS belum dikonfigurasi. Silakan isi CONFIG terlebih dahulu.", true);
    return;
  }

  const button = $("contactSubmit");
  button.disabled = true;
  button.textContent = "Mengirim...";

  try {
    await emailjs.send(CONFIG.EMAILJS_SERVICE_ID, CONFIG.EMAILJS_TEMPLATE_ID, {
      from_name: $("contactName").value.trim(),
      reply_to: $("contactEmail").value.trim(),
      subject: $("contactSubject").value.trim(),
      message: $("contactMessage").value.trim()
    });

    status("contactStatus", "Pesan berhasil dikirim. Terima kasih sudah menghubungi kami!");
    $("contactForm").reset();
  } catch (error) {
    console.error(error);
    status("contactStatus", "Pesan gagal dikirim. Periksa konfigurasi EmailJS dan coba lagi.", true);
  } finally {
    button.disabled = false;
    button.textContent = "Kirim Pesan ↗";
  }
});

// 4. AUTHENTICATION PENGUNJUNG
async function initializeVisitor() {
  if (!db) {
    status("chatStatus", unavailableMessage(), true);
    $("guestList").innerHTML = '<div class="empty-state">Supabase belum dikonfigurasi.</div>';
    $("topicList").innerHTML = '<div class="empty-state">Supabase belum dikonfigurasi.</div>';
    return;
  }

  try {
    let { data: { session } } = await db.auth.getSession();

    if (!session) {
      const result = await db.auth.signInAnonymously();
      if (result.error) throw result.error;
      session = result.data.session;
    }

    currentUser = session.user;

    // Admin tidak menggunakan percakapan anonim sebagai pengunjung.
    if (currentUser.id !== CONFIG.ADMIN_UID) {
      await createConversation();
    }

    await Promise.all([
      loadGuestbook(),
      loadTopics(),
      loadChat()
    ]);

    subscribeRealtime();
  } catch (error) {
    console.error(error);
    status("chatStatus", "Tidak dapat terhubung ke layanan. Periksa konfigurasi Supabase.", true);
  }
}

async function createConversation() {
  const { data, error } = await db
    .from("conversations")
    .select("*")
    .eq("visitor_id", currentUser.id)
    .limit(1)
    .maybeSingle();

  if (error) throw error;

  if (data) {
    currentConversation = data.id;
    return;
  }

  const result = await db
    .from("conversations")
    .insert({ visitor_id: currentUser.id })
    .select()
    .single();

  if (result.error) throw result.error;
  currentConversation = result.data.id;
}

// 5. LIVE CHAT
async function loadChat() {
  if (!db || !currentConversation) return;

  const { data, error } = await db
    .from("chat_messages")
    .select("*")
    .eq("conversation_id", currentConversation)
    .order("created_at", { ascending: true });

  if (error) {
    console.error(error);
    status("chatStatus", "Chat belum dapat dimuat. Periksa kebijakan akses database.", true);
    return;
  }

  const box = $("chatMessages");

  if (!data.length) {
    box.innerHTML = '<div class="empty-state">Belum ada pesan. Mulai percakapan dengan admin!</div>';
    return;
  }

  box.innerHTML = data.map(message => `
    <div class="chat-message ${message.sender_id === currentUser.id ? "mine" : ""}">
      ${safeText(message.message)}
      <small>${formatDate(message.created_at)}</small>
    </div>
  `).join("");

  box.scrollTop = box.scrollHeight;
}

$("chatForm").addEventListener("submit", async event => {
  event.preventDefault();

  if (!db || !currentUser || !currentConversation) {
    status("chatStatus", unavailableMessage(), true);
    return;
  }

  const message = $("chatInput").value.trim();
  if (!message) return;

  const button = $("chatForm").querySelector("button");
  button.disabled = true;

  const { error } = await db.from("chat_messages").insert({
    conversation_id: currentConversation,
    sender_id: currentUser.id,
    message
  });

  button.disabled = false;

  if (error) {
    console.error(error);
    status("chatStatus", "Pesan belum terkirim. Periksa koneksi dan kebijakan database.", true);
    return;
  }

  $("chatInput").value = "";
  await loadChat();
  status("chatStatus", "Pesan terkirim.");
});

// 6. GUESTBOOK
async function loadGuestbook() {
  if (!db) return;

  const { data, error } = await db
    .from("guestbook")
    .select("*")
    .eq("approved", true)
    .order("created_at", { ascending: false });

  if (error) {
    console.error(error);
    $("guestList").innerHTML = '<div class="empty-state">Pesan belum dapat dimuat.</div>';
    return;
  }

  $("guestList").innerHTML = data.length ? data.map(item => `
    <article class="guest-card">
      <p>“${safeText(item.message)}”</p>
      <strong>${safeText(item.name)}</strong>
      <small>${formatDate(item.created_at)}</small>
    </article>
  `).join("") : '<div class="empty-state">Belum ada pesan. Jadilah yang pertama!</div>';
}

$("guestForm").addEventListener("submit", async event => {
  event.preventDefault();

  if (!db) {
    status("guestStatus", unavailableMessage(), true);
    return;
  }

  const name = $("guestName").value.trim();
  const message = $("guestMessage").value.trim();
  if (!name || !message) return;

  const { error } = await db.from("guestbook").insert({
    name, message, approved: false
  });

  if (error) {
    console.error(error);
    status("guestStatus", "Pesan gagal dikirim. Coba lagi nanti.", true);
    return;
  }

  $("guestForm").reset();
  status("guestStatus", "Terima kasih! Pesanmu menunggu persetujuan admin.");
});

// 7. DISCUSSION FORUM
async function loadTopics() {
  if (!db) return;

  const { data, error } = await db
    .from("forum_topics")
    .select("*")
    .eq("approved", true)
    .order("created_at", { ascending: false });

  if (error) {
    console.error(error);
    $("topicList").innerHTML = '<div class="empty-state">Diskusi belum dapat dimuat.</div>';
    return;
  }

  if (!data.length) {
    $("topicList").innerHTML = '<div class="empty-state">Belum ada topik diskusi. Mulai percakapan pertama!</div>';
    return;
  }

  $("topicList").innerHTML = data.map(topic => `
    <article class="topic-card" data-topic="${safeText(topic.id)}">
      <div class="topic-meta">Oleh ${safeText(topic.author_name)} · ${formatDate(topic.created_at)}</div>
      <h3>${safeText(topic.title)}</h3>
      <p>${safeText(topic.body)}</p>
      <div class="reply-list" id="replies-${safeText(topic.id)}">Memuat balasan...</div>
      <form class="reply-form" data-reply-topic="${safeText(topic.id)}">
        <input name="replyName" maxlength="80" placeholder="Nama kamu" required>
        <input name="replyBody" maxlength="1000" placeholder="Tulis balasan..." required>
        <button class="btn btn-outline" type="submit">Balas</button>
      </form>
    </article>
  `).join("");

  for (const topic of data) {
    await loadReplies(topic.id);
  }
}

async function loadReplies(topicId) {
  const { data, error } = await db
    .from("forum_replies")
    .select("*")
    .eq("topic_id", topicId)
    .eq("approved", true)
    .order("created_at", { ascending: true });

  const box = document.getElementById(`replies-${topicId}`);
  if (!box) return;

  if (error) {
    box.textContent = "Balasan belum dapat dimuat.";
    return;
  }

  box.innerHTML = data.length
    ? data.map(reply => `
      <div class="reply-item"><strong>${safeText(reply.author_name)}:</strong>
      ${safeText(reply.body)}</div>
    `).join("")
    : '<div class="reply-item">Belum ada balasan.</div>';
}

$("topicForm").addEventListener("submit", async event => {
  event.preventDefault();

  if (!db) {
    status("forumStatus", unavailableMessage(), true);
    return;
  }

  const { error } = await db.from("forum_topics").insert({
    author_name: $("topicName").value.trim(),
    title: $("topicTitle").value.trim(),
    body: $("topicBody").value.trim(),
    approved: false
  });

  if (error) {
    console.error(error);
    status("forumStatus", "Topik gagal dikirim. Coba lagi.", true);
    return;
  }

  $("topicForm").reset();
  status("forumStatus", "Topik berhasil dikirim dan menunggu persetujuan admin.");
});

$("topicList").addEventListener("submit", async event => {
  const form = event.target.closest(".reply-form");
  if (!form) return;
  event.preventDefault();

  if (!db) return;

  const topicId = form.dataset.replyTopic;
  const name = form.elements.replyName.value.trim();
  const body = form.elements.replyBody.value.trim();

  const { error } = await db.from("forum_replies").insert({
    topic_id: topicId,
    author_name: name,
    body,
    approved: false
  });

  if (error) {
    alert("Balasan gagal dikirim. Silakan coba lagi.");
    console.error(error);
    return;
  }

  form.reset();
  alert("Balasan dikirim dan menunggu persetujuan admin.");
});

// 8. REALTIME UPDATE
function subscribeRealtime() {
  if (!db) return;

  db.channel("community-public-updates")
    .on("postgres_changes", {
      event: "*", schema: "public", table: "guestbook"
    }, loadGuestbook)
    .on("postgres_changes", {
      event: "*", schema: "public", table: "forum_topics"
    }, loadTopics)
    .subscribe();

  if (currentConversation) {
    db.channel("visitor-chat-" + currentConversation)
      .on("postgres_changes", {
        event: "*",
        schema: "public",
        table: "chat_messages",
        filter: `conversation_id=eq.${currentConversation}`
      }, loadChat)
      .subscribe();
  }
}

// 9. ADMIN LOGIN
$("adminLoginForm").addEventListener("submit", async event => {
  event.preventDefault();

  if (!db) {
    status("adminStatus", unavailableMessage(), true);
    return;
  }

  const email = $("adminEmail").value.trim();
  const password = $("adminPassword").value;

  const { data, error } = await db.auth.signInWithPassword({ email, password });

  if (error) {
    status("adminStatus", "Login gagal. Periksa email dan password.", true);
    return;
  }

  if (data.user.id !== CONFIG.ADMIN_UID) {
    await db.auth.signOut();
    status("adminStatus", "Akun ini tidak memiliki akses admin.", true);
    return;
  }

  currentUser = data.user;
  isAdmin = true;

  $("adminLoginArea").hidden = true;
  $("adminDashboard").hidden = false;
  status("adminStatus", "Berhasil masuk sebagai admin.");

  await loadAdminDashboard();
});

$("adminLogout").addEventListener("click", async () => {
  if (!db) return;
  await db.auth.signOut();
  isAdmin = false;
  currentUser = null;
  $("adminDashboard").hidden = true;
  $("adminLoginArea").hidden = false;
  status("adminStatus", "Kamu sudah keluar dari dashboard admin.");
});

// 10. ADMIN DASHBOARD
async function loadAdminDashboard() {
  if (!isAdmin || !db) return;

  await Promise.all([
    loadAdminGuestbook(),
    loadAdminTopics(),
    loadAdminReplies(),
    loadAdminChats()
  ]);
}

async function loadAdminGuestbook() {
  const { data, error } = await db.from("guestbook")
    .select("*").order("created_at", { ascending: false });

  const box = $("adminGuestList");
  if (error) {
    box.textContent = "Tidak dapat memuat pesan.";
    return;
  }

  box.innerHTML = data.length ? data.map(item => `
    <div class="admin-item">
      <strong>${safeText(item.name)}</strong> — ${safeText(item.message)}
      <br>Status: ${item.approved ? "Disetujui" : "Menunggu"}
      <br>
      ${!item.approved ? `<button data-action="approve-guest" data-id="${safeText(item.id)}">Setujui</button>` : ""}
      <button data-action="delete-guest" data-id="${safeText(item.id)}">Hapus</button>
    </div>
  `).join("") : "Belum ada pesan.";
}

async function loadAdminTopics() {
  const { data, error } = await db.from("forum_topics")
    .select("*").order("created_at", { ascending: false });

  const box = $("adminTopicList");
  if (error) {
    box.textContent = "Tidak dapat memuat topik.";
    return;
  }

  box.innerHTML = data.length ? data.map(item => `
    <div class="admin-item">
      <strong>${safeText(item.title)}</strong><br>
      Oleh ${safeText(item.author_name)}<br>
      Status: ${item.approved ? "Disetujui" : "Menunggu"}<br>
      ${!item.approved ? `<button data-action="approve-topic" data-id="${safeText(item.id)}">Setujui</button>` : ""}
      <button data-action="delete-topic" data-id="${safeText(item.id)}">Hapus</button>
    </div>
  `).join("") : "Belum ada topik.";
}

async function loadAdminReplies() {
  const { data, error } = await db.from("forum_replies")
    .select("*").order("created_at", { ascending: false });

  const box = $("adminReplyList");
  if (error) {
    box.textContent = "Tidak dapat memuat balasan.";
    return;
  }

  box.innerHTML = data.length ? data.map(item => `
    <div class="admin-item">
      <strong>${safeText(item.author_name)}</strong>: ${safeText(item.body)}<br>
      Status: ${item.approved ? "Disetujui" : "Menunggu"}<br>
      ${!item.approved ? `<button data-action="approve-reply" data-id="${safeText(item.id)}">Setujui</button>` : ""}
      <button data-action="delete-reply" data-id="${safeText(item.id)}">Hapus</button>
    </div>
  `).join("") : "Belum ada balasan.";
}

async function loadAdminChats() {
  const { data, error } = await db.from("conversations")
    .select("*").order("created_at", { ascending: false });

  const box = $("adminChatList");
  if (error) {
    box.textContent = "Tidak dapat memuat percakapan.";
    return;
  }

  box.innerHTML = data.length ? data.map(item => `
    <div class="admin-item">
      <strong>Percakapan pengunjung</strong><br>
      ID: ${safeText(item.id)}<br>
      <button data-action="open-chat" data-id="${safeText(item.id)}">Buka Chat</button>
    </div>
  `).join("") : "Belum ada percakapan.";
}

// 11. ADMIN MODERATION
$("adminDashboard").addEventListener("click", async event => {
  const button = event.target.closest("button[data-action]");
  if (!button || !isAdmin) return;

  const action = button.dataset.action;
  const id = button.dataset.id;

  const actions = {
    "approve-guest": ["guestbook", { approved: true }],
    "delete-guest": ["guestbook", null],
    "approve-topic": ["forum_topics", { approved: true }],
    "delete-topic": ["forum_topics", null],
    "approve-reply": ["forum_replies", { approved: true }],
    "delete-reply": ["forum_replies", null]
  };

  if (action === "open-chat") {
    await openAdminChat(id);
    return;
  }

  const config = actions[action];
  if (!config) return;

  const [table, update] = config;

  if (action.startsWith("delete-") && !confirm("Yakin ingin menghapus kiriman ini?")) {
    return;
  }

  let query = db.from(table).delete().eq("id", id);

  if (update) {
    query = db.from(table).update(update).eq("id", id);
  }

  const { error } = await query;

  if (error) {
    alert("Aksi gagal. Periksa kebijakan database.");
    console.error(error);
    return;
  }

  await loadAdminDashboard();
  await loadGuestbook();
  await loadTopics();
});

// 12. ADMIN CHAT
async function openAdminChat(conversationId) {
  const box = $("adminChatList");

  box.innerHTML = `
    <div class="admin-item">
      <strong>Chat Pengunjung</strong>
      <div id="adminChatMessages" class="chat-messages">Memuat pesan...</div>
      <form id="adminChatForm" class="reply-form">
        <input id="adminChatInput" maxlength="1000" placeholder="Balas pesan pengunjung..." required>
        <button class="btn btn-primary" type="submit">Kirim</button>
      </form>
    </div>
  `;

  async function refreshAdminMessages() {
    const { data, error } = await db.from("chat_messages")
      .select("*")
      .eq("conversation_id", conversationId)
      .order("created_at", { ascending: true });

    const messages = $("adminChatMessages");
    if (!messages) return;

    if (error) {
      messages.textContent = "Pesan tidak dapat dimuat.";
      return;
    }

    messages.innerHTML = data.length ? data.map(item => `
      <div class="chat-message ${item.sender_id === currentUser.id ? "mine" : ""}">
        ${safeText(item.message)}
        <small>${item.sender_id === currentUser.id ? "Admin" : "Pengunjung"} · ${formatDate(item.created_at)}</small>
      </div>
    `).join("") : "Belum ada pesan.";

    messages.scrollTop = messages.scrollHeight;
  }

  await refreshAdminMessages();

  $("adminChatForm").addEventListener("submit", async event => {
    event.preventDefault();

    const message = $("adminChatInput").value.trim();
    if (!message) return;

    const { error } = await db.from("chat_messages").insert({
      conversation_id: conversationId,
      sender_id: currentUser.id,
      message
    });

    if (error) {
      alert("Pesan admin gagal dikirim.");
      console.error(error);
      return;
    }

    $("adminChatInput").value = "";
    await refreshAdminMessages();
  });
}

// 13. START
initializeVisitor();
