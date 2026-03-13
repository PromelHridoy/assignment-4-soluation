let currentTab = "all";
const tabActive = ['bg-blue-900', 'border-blue'];
const tabInactive = ['bg-gray-900', 'text-gray-700', 'border-state-200'];
function switchTab(tab){
    console.log(tab);
    const tabs = ['all', 'interview', 'rejected'];
    tabs.forEach(element => {
        const tabName = document.getElementById(`tab-${element}`);
        console.log(tabName);
        if(element === tab){
            tabName.classList.remove(...tabActive);
            tabName.classList.add(...tabInactive);
        }else {
            tabName.classList.remove(...tabInactive);
            tabName.classList.add(...tabActive);
        }
    });
}

// let currentTab = "all";

// const tabActive = ["bg-navy-600", "border-navy-900"];
// const tabInactive = ['bg-gray-200', 'text-gray-700', 'border-state-200'];

// function switchTab(tab){

//     const tabs = ['all', 'interview', 'rejected'];

//     tabs.forEach(element => {

//         const tabName = document.getElementById("tab-" + element);

//         if(element === tab){

//             tabName.classList.remove(...tabInactive);
//             tabName.classList.add(...tabActive);

//         } else {

//             tabName.classList.remove(...tabActive);
//             tabName.classList.add(...tabInactive);

//         }

//     });

//     currentTab = tab;
// }