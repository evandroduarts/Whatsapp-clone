const contacts = [
  {
    id: 1,
    name: "Shopee",
    avatar: "https://imagensempng.com.br/wp-content/uploads/2023/04/Logo-Shopee-Png.png",
    lastMessage: "Seu pedido #1234 foi enviado!",
    lastMessageTime: "07:15",
    status: "online",
    messages: [
      { fromMe: false, text: "🍃 Shopee: Seu pedido #1234 está a caminho!", time: "07:15" },
      { fromMe: true, text: "Obrigado!", time: "07:16" }
    ],
  },
  {
    id: 2,
    name: "Claro",
    avatar: "data:image/png;base64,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",
    lastMessage: "Nova fatura disponível",
    lastMessageTime: "06:45",
    status: "online",
    messages: [
      { fromMe: false, text: "Claro: Sua nova fatura está disponível.", time: "06:45" },
      { fromMe: true, text: "Vou pagar agora", time: "06:50" }
    ],
  },
  {
    id: 3,
    name: "Facebook",
    avatar: "https://cdn-icons-png.flaticon.com/512/733/733547.png",
    lastMessage: "Você foi marcado em uma foto",
    lastMessageTime: "05:30",
    status: "offline",
    messages: [
      { fromMe: false, text: "Facebook: João te marcou em uma foto.", time: "05:30" },
      { fromMe: true, text: "Ver agora", time: "05:31" }
    ],
  },
  {
    id: 4,
    name: "WhatsApp Atualizações",
    avatar: "https://cdn-icons-png.flaticon.com/512/124/124034.png",
    lastMessage: "Versão 2.25.123 lançada",
    lastMessageTime: "04:10",
    status: "online",
    messages: [
      { fromMe: false, text: "WhatsApp: Nova versão 2.25.123 disponível", time: "04:10" },
      { fromMe: true, text: "Atualizei agora", time: "04:15" }
    ],
  },
  {
    id: 5,
    name: "Maria",
    avatar: "https://randomuser.me/api/portraits/women/65.jpg",
    lastMessage: "Até amanhã na faculdade!",
    lastMessageTime: "23:10",
    status: "online",
    messages: [
      { fromMe: true, text: "Chegou bem em casa?", time: "23:05" },
      { fromMe: false, text: "Sim, obrigada ❤️ até amanhã na faculdade!", time: "23:10" }
    ],
  },
  {
    id: 6,
    name: "João",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    lastMessage: "Bora jogar mais tarde?",
    lastMessageTime: "21:20",
    status: "offline",
    messages: [
      { fromMe: false, text: "Bora jogar mais tarde?", time: "21:20" },
      { fromMe: true, text: "Fechado 🔥", time: "21:21" }
    ],
  },
  {
    id: 7,
    name: "Ana",
    avatar: "https://randomuser.me/api/portraits/women/12.jpg",
    lastMessage: "Já viu a série nova?",
    lastMessageTime: "19:50",
    status: "online",
    messages: [
      { fromMe: false, text: "Já viu a série nova da Netflix?", time: "19:50" },
      { fromMe: true, text: "Ainda não, vou começar hoje!", time: "19:52" }
    ],
  },
  {
    id: 8,
    name: "Carlos",
    avatar: "https://randomuser.me/api/portraits/men/85.jpg",
    lastMessage: "Me chama no Discord",
    lastMessageTime: "18:30",
    status: "offline",
    messages: [
      { fromMe: true, text: "Tá ocupado?", time: "18:25" },
      { fromMe: false, text: "Me chama no Discord rapidão", time: "18:30" }
    ],
  },
  {
    id: 9,
    name: "Julia",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    lastMessage: "Boa noite 💖",
    lastMessageTime: "22:40",
    status: "online",
    messages: [
      { fromMe: false, text: "Boa noite 💖", time: "22:40" },
      { fromMe: true, text: "Boa noite, até amanhã 😍", time: "22:41" }
    ],
  },
  {
    id: 10,
    name: "Pedro",
    avatar: "https://randomuser.me/api/portraits/men/21.jpg",
    lastMessage: "Chegando aí!",
    lastMessageTime: "17:05",
    status: "online",
    messages: [
      { fromMe: false, text: "Chegando aí!", time: "17:05" },
      { fromMe: true, text: "Beleza 🚗", time: "17:06" }
    ],
  },
  {
    id: 11,
    name: "Lucas",
    avatar: "https://randomuser.me/api/portraits/men/76.jpg",
    lastMessage: "Partiu academia?",
    lastMessageTime: "16:40",
    status: "offline",
    messages: [
      { fromMe: false, text: "Partiu academia?", time: "16:40" },
      { fromMe: true, text: "Tô dentro 💪", time: "16:42" }
    ],
  },
  {
    id: 12,
    name: "Fernanda",
    avatar: "https://randomuser.me/api/portraits/women/71.jpg",
    lastMessage: "Boa sorte amanhã!",
    lastMessageTime: "15:30",
    status: "online",
    messages: [
      { fromMe: false, text: "Boa sorte amanhã na prova!", time: "15:30" },
      { fromMe: true, text: "Valeu ❤️", time: "15:32" }
    ],
  },
  {
    id: 13,
    name: "Banco Itaú",
    avatar: "https://logospng.org/download/itau/logo-itau-4096.png",
    lastMessage: "Compra aprovada",
    lastMessageTime: "14:50",
    status: "online",
    messages: [
      { fromMe: false, text: "Itaú: Compra aprovada no cartão final 1234.", time: "14:50" }
    ],
  },
  {
    id: 14,
    name: "Netflix",
    avatar: "https://logodownload.org/wp-content/uploads/2014/10/netflix-logo-0.png",
    lastMessage: "Nova série disponível",
    lastMessageTime: "13:00",
    status: "online",
    messages: [
      { fromMe: false, text: "Netflix: Nova temporada de Stranger Things já disponível.", time: "13:00" }
    ],
  },
  {
    id: 15,
    name: "Amazon",
    avatar: "https://logodownload.org/wp-content/uploads/2014/04/amazon-logo.png",
    lastMessage: "Seu pacote saiu para entrega",
    lastMessageTime: "12:20",
    status: "online",
    messages: [
      { fromMe: false, text: "Amazon: Seu pacote saiu para entrega 🚚", time: "12:20" }
    ],
  },
  {
    id: 16,
    name: "Grupo da Família",
    avatar: "https://cdn-icons-png.flaticon.com/512/194/194938.png",
    lastMessage: "Almoço domingo confirmado!",
    lastMessageTime: "11:10",
    status: "online",
    messages: [
      { fromMe: false, text: "Almoço domingo confirmado!", time: "11:10" },
      { fromMe: true, text: "Estarei lá 🍲", time: "11:12" }
    ],
  },
  {
    id: 17,
    name: "Prof. Ricardo",
    avatar: "https://randomuser.me/api/portraits/men/14.jpg",
    lastMessage: "Tragam o trabalho impresso",
    lastMessageTime: "10:15",
    status: "offline",
    messages: [
      { fromMe: false, text: "Tragam o trabalho impresso amanhã.", time: "10:15" }
    ],
  },
  {
    id: 18,
    name: "Uber",
    avatar: "data:image/png;base64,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",
    lastMessage: "Seu motorista chegou",
    lastMessageTime: "09:05",
    status: "online",
    messages: [
      { fromMe: false, text: "Uber: Seu motorista chegou 🚘", time: "09:05" }
    ],
  },
  {
    id: 19,
    name: "Gabriela",
    avatar: "https://randomuser.me/api/portraits/women/19.jpg",
    lastMessage: "Cê vem hoje?",
    lastMessageTime: "08:40",
    status: "online",
    messages: [
      { fromMe: false, text: "Cê vem hoje?", time: "08:40" },
      { fromMe: true, text: "Sim, mais tarde 😉", time: "08:42" }
    ],
  },
  {
    id: 20,
    name: "Delivery Burguer",
    avatar: "https://cdn-icons-png.flaticon.com/512/3075/3075977.png",
    lastMessage: "Seu pedido está pronto",
    lastMessageTime: "08:00",
    status: "online",
    messages: [
      { fromMe: false, text: "🍔 Seu pedido está pronto para retirada!", time: "08:00" }
    ],
  }
];

let currentChatId = null;

const chatListEl = document.getElementById("chat-list");
const chatMessagesEl = document.getElementById("chat-messages");
const chatNameEl = document.getElementById("chat-name");
const chatProfilePicEl = document.getElementById("chat-profile-pic");
const chatStatusEl = document.getElementById("chat-status");
const messageInputEl = document.getElementById("message-input");
const sendBtn = document.getElementById("send-btn");
const searchInput = document.getElementById("search-input");
const chatHeaderEl = document.getElementById("chat-header");
const chatInputAreaEl = document.getElementById("chat-input-area");
const startScreenEl = document.getElementById("start-screen");

chatProfilePicEl.onerror = function () {
  this.src = "https://i.ibb.co/y6jD3nM/default-avatar.png";
};

function formatTime(date = new Date()) {
  let h = date.getHours();
  let m = date.getMinutes();
  if (h < 10) h = "0" + h;
  if (m < 10) m = "0" + m;
  return `${h}:${m}`;
}

function renderContactList(filter = "") {
  chatListEl.innerHTML = "";
  const filteredContacts = contacts.filter((c) =>
    c.name.toLowerCase().includes(filter.toLowerCase())
  );

  filteredContacts.forEach((contact) => {
    const chatItem = document.createElement("div");
    chatItem.classList.add("chat-item");
    if (contact.id === currentChatId) chatItem.classList.add("active");

    chatItem.innerHTML = `
      <img class="chat-photo" src="${contact.avatar}" alt="Foto de ${contact.name}" 
           onerror="this.onerror=null;this.src='https://i.ibb.co/y6jD3nM/default-avatar.png';" />
      <div class="chat-details">
        <div class="chat-top">
          <span>${contact.name}</span>
          <span class="chat-time">${contact.lastMessageTime}</span>
        </div>
        <div class="chat-bottom">
          ${contact.lastMessage}
        </div>
      </div>
    `;

    chatItem.addEventListener("click", () => {
      currentChatId = contact.id;
      renderContactList(searchInput.value);
      renderChatMessages();
      messageInputEl.focus();
    });

    chatListEl.appendChild(chatItem);
  });
}

function renderChatMessages() {
  if (currentChatId === null) {
    chatHeaderEl.style.display = "flex";
    chatHeaderEl.classList.add("no-chat");
    chatNameEl.textContent = "WhatsApp";
    chatProfilePicEl.style.display = "none";
    chatStatusEl.style.display = "none";

    chatInputAreaEl.style.display = "none";

    startScreenEl.style.display = "flex";
    chatMessagesEl.style.justifyContent = "center";
    chatMessagesEl.style.alignItems = "center";
    chatMessagesEl.innerHTML = "";
    chatMessagesEl.appendChild(startScreenEl);
    return;
  }

  const contact = contacts.find((c) => c.id === currentChatId);
  if (!contact) return;

  chatHeaderEl.style.display = "flex";
  chatHeaderEl.classList.remove("no-chat");
  chatNameEl.textContent = contact.name;
  chatProfilePicEl.src = contact.avatar;
  chatProfilePicEl.style.display = "block";
  chatStatusEl.style.display = "block";
  chatStatusEl.textContent = contact.status === "online" ? "Online" : "Offline";

  chatInputAreaEl.style.display = "flex";
  startScreenEl.style.display = "none";
  chatMessagesEl.style.justifyContent = "flex-start";
  chatMessagesEl.style.alignItems = "unset";

  chatMessagesEl.innerHTML = "";
  contact.messages.forEach((msg) => {
    const messageEl = document.createElement("div");
    messageEl.classList.add("message");
    messageEl.classList.add(msg.fromMe ? "sent" : "received");
    messageEl.innerHTML = `
      ${msg.text}
      <span class="timestamp">${msg.time}</span>
    `;
    chatMessagesEl.appendChild(messageEl);
  });

  chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
}

sendBtn.addEventListener("click", () => {
  if (!messageInputEl.value.trim() || currentChatId === null) return;

  const contact = contacts.find((c) => c.id === currentChatId);
  const time = formatTime();
  const newMessage = {
    fromMe: true,
    text: messageInputEl.value.trim(),
    time,
  };
  contact.messages.push(newMessage);
  contact.lastMessage = messageInputEl.value.trim();
  contact.lastMessageTime = time;

  messageInputEl.value = "";
  renderContactList(searchInput.value);
  renderChatMessages();
});

messageInputEl.addEventListener("keypress", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendBtn.click();
  }
});

searchInput.addEventListener("input", (e) => {
  renderContactList(e.target.value);
});

renderContactList();
renderChatMessages();
