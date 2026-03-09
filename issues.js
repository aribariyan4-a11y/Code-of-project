let allIssues = []

const loadIssues = () =>{
fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues")
.then(res=> res.json())
.then(json => {

allIssues = json.data;
displayIssues(allIssues);

});
};
const displayIssues = (Issues) => {

const issueContainer = document.getElementById("issues-container");
issueContainer.innerHTML = "";


for(let Issue of Issues){

const btnDiv = document.createElement("div");

btnDiv.innerHTML = `
<div class="bg-white shadow-md rounded-selector mt-4 w-70 p-3">
<div class="flex justify-between py-2">
        <img src="assets/${Issue.status === "open" ? "Open-Status.png" : "Closed-Status.png"}" class="w-8">

        <span class="bg-red-300 text-red-500 p-1 rounded-sm">
        ${Issue.priority}
        </span>

        </div>

        <h1 class="font-bold">${Issue.title}</h1>

        <p class="text-gray-500 mb-5">
    ${Issue.description}
        </p>

    <span class="bg-red-300 text-red-500 rounded-sm p-1 mr-1">
    <i class="fa-solid fa-bug"></i> ${Issue.labels}
    </span>

    <hr class="w-full mt-5 text-gray-400">

        <p class="text-gray-500 mb-2">
    #${Issue.id} by ${Issue.author}
    </p>

<p class="text-gray-500">
${new Date(Issue.createdAt).toLocaleDateString()}
</p>

    </div>

    `;

issueContainer.append(btnDiv);

}

};

const setActiveBtn = (status) => {

  document.getElementById("tab-all").classList.remove("btn-active");
  document.getElementById("tab-open").classList.remove("btn-active");
  document.getElementById("tab-closed").classList.remove("btn-active");


  if(status === "all"){
    document.getElementById("tab-all").classList.add("btn-active");
  }

  if(status === "open"){
    document.getElementById("tab-open").classList.add("btn-active");
  }

  if(status === "closed"){
    document.getElementById("tab-closed").classList.add("btn-active");
  }


  let filteredIssues = [];

  if(status === "all"){
    filteredIssues = allIssues;
  }

  else if(status === "open"){
    filteredIssues = allIssues.filter(issue => issue.status === "open");
  }

  else if(status === "closed"){
    filteredIssues = allIssues.filter(issue => issue.status === "closed");
  }

  displayIssues(filteredIssues);
};
 
loadIssues();