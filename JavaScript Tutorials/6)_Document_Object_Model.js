// Document Object Model (DOM) in JavaScript
// Grab elements
const title = document.getElementById("main-title");
const container = document.getElementById("container");
const btn = document.getElementById("action-btn");

// Function to run DOM actions
function runDomActions() {
  // Window object
  console.log("Window width:", window.innerWidth);

  // console.dir
  console.dir(title);

  // childNodes
  console.log("Child nodes:", container.childNodes);

  // querySelector & querySelectorAll
  const firstChild = document.querySelector(".child");
  const allChildren = document.querySelectorAll(".child");
  console.log("First child:", firstChild.textContent);
  console.log("Total children:", allChildren.length);

  // getElementsByClassName / TagName / Id
  console.log(document.getElementsByClassName("child"));
  console.log(document.getElementsByTagName("p"));
  console.log(document.getElementById("inline-style"));

  // innerText, innerHTML, textContent
  title.innerText = "Changed with innerText";
  title.innerHTML = "<i>Changed with innerHTML</i>";
  console.log("TextContent:", title.textContent);

  // tagName
  console.log("Tag name:", title.tagName);

  // getAttribute / setAttribute
  console.log("Container ID:", container.getAttribute("id"));
  container.setAttribute("data-info", "demo");

  // style
  title.style.color = "red";

  // prepend / append
  const newPara1 = document.createElement("p");
  newPara1.textContent = "Prepended paragraph";
  container.prepend(newPara1);

  const newPara2 = document.createElement("p");
  newPara2.textContent = "Appended paragraph";
  container.append(newPara2);

  // before / after
  const beforeEl = document.createElement("p");
  beforeEl.textContent = "Inserted before button";
  btn.before(beforeEl);

  const afterEl = document.createElement("p");
  afterEl.textContent = "Inserted after button";
  btn.after(afterEl);

  // remove
  document.getElementById("inline-style").remove();

  // appendChild / removeChild
  const extra = document.createElement("p");
  extra.textContent = "Extra child";
  container.appendChild(extra);
  container.removeChild(extra);

  // classList.add / remove
  title.classList.add("highlight");
  setTimeout(() => {
    title.classList.remove("highlight");
  }, 2000);
}

// Attach event listener
btn.addEventListener("click", runDomActions);
