/* active page */
const page = location.pathname.split("/").pop();

document.querySelectorAll(".sidebar a").forEach(link => {
  if (link.getAttribute("href") === page) {
    link.classList.add("active");
  }
});

/* charts */
if (document.getElementById("barChart")) {

  new Chart(document.getElementById("barChart"), {
    type: "bar",
    data: {
      labels: ["يناير", "فبراير", "مارس", "أبريل"],
      datasets: [{
        label: "المبيعات",
        data: [12, 19, 8, 25],
        backgroundColor: "#7c3aed"
      }]
    }
  });

  new Chart(document.getElementById("lineChart"), {
    type: "line",
    data: {
      labels: ["يناير", "فبراير", "مارس", "أبريل"],
      datasets: [{
        label: "المستخدمين",
        data: [200, 400, 300, 700],
        borderColor: "#06b6d4",
        tension: 0.4
      }]
    }
  });

}