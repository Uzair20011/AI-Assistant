// 🧠 AI Study Assistant (Browser Version)


function getMemory() {
  const data = localStorage.getItem("studyMemory");
  return data ? JSON.parse(data) : [];
}

function saveMemory(memory) {
  localStorage.setItem("studyMemory", JSON.stringify(memory));
}

function showMenu() {
  const choice = prompt(
    "📚 AI Study Assistant\n\n" +
    "1️⃣ Add new topic\n" +
    "2️⃣ Review random topic\n" +
    "3️⃣ Search a topic\n" +
    "4️⃣ Delete a topic\n" +
    "5️⃣ Show all topics\n" +
    "6️⃣ Exit\n\n" +
    "Enter your choice:"
  );

  handleChoice(choice);
}

function handleChoice(choice) {
  let memory = getMemory();

  switch (choice) {
    case "1":
      const title = prompt("Enter topic title:");
      const summary = prompt("Enter short summary:");
      memory.push({ title, summary });
      saveMemory(memory);
      alert("✅ Topic saved!");
      break;

    case "2":
      if (memory.length === 0) {
        alert("⚠️ No topics to review!");
        break;
      }
      const random = memory[Math.floor(Math.random() * memory.length)];
      alert(`🧩 Random Review:\n\n📘 ${random.title}\n🧠 ${random.summary}`);
      break;

    case "3":
      const keyword = prompt("Enter keyword to search:");
      const results = memory.filter((t) =>
        t.title.toLowerCase().includes(keyword.toLowerCase())
      );
      if (results.length === 0) {
        alert("❌ No matching topics found.");
      } else {
        alert(
          "🔎 Search Results:\n\n" +
          results.map((r, i) => `${i + 1}. ${r.title} → ${r.summary}`).join("\n\n")
        );
      }
      break;

    case "4":
      const delTitle = prompt("Enter exact title to delete:");
      const index = memory.findIndex(
        (t) => t.title.toLowerCase() === delTitle.toLowerCase()
      );
      if (index === -1) {
        alert("❌ Topic not found.");
      } else {
        memory.splice(index, 1);
        saveMemory(memory);
        alert("🗑️ Topic deleted successfully.");
      }
      break;

    case "5":
      if (memory.length === 0) {
        alert("⚠️ No topics added yet.");
      } else {
        alert(
          "📜 All Topics:\n\n" +
          memory.map((t, i) => `${i + 1}. ${t.title} → ${t.summary}`).join("\n\n")
        );
      }
      break;

    case "6":
      alert("👋 Goodbye! Keep studying!");
      return;

    default:
      alert("❌ Invalid choice. Try again.");
  }

  showMenu(); 
}


showMenu();
