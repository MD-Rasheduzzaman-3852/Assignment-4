let interviewList=[];
let rejectedList=[];
let currentStatus='all';
const allFilterBtn=document.getElementById("all-filter-btn");
const interviewFilterBtn=document.getElementById("interview-filter-btn");
const rejectedFilterBtn=document.getElementById("rejected-filter-btn");

let total=document.getElementById("total");
let interviewCount=document.getElementById("interviewCount");
let rejectedCount=document.getElementById("rejectedCount");

const alljobsSection=document.getElementById("alljobs");

const mainContainer=document.querySelector("main");

const filterSection=document.getElementById("filtered-section")

function calculateCount(){
    total.innerText=alljobsSection.children.length;

    interviewCount.innerText=interviewList.length;
    rejectedCount.innerText=rejectedList.length;
}
calculateCount();

function toggleStyle(id){
allFilterBtn.classList.remove('bg-[#3B82F6]','text-white','font-semibold');
interviewFilterBtn.classList.remove('bg-[#3B82F6]','text-white','font-semibold');
rejectedFilterBtn.classList.remove('bg-[#3B82F6]','text-white','font-semibold');

allFilterBtn.classList.add('bg-white','text-[#64748B]');
interviewFilterBtn.classList.add('bg-white','text-[#64748B]');
rejectedFilterBtn.classList.add('bg-white','text-[#64748B]');

const selected=document.getElementById(id);
selected.classList.remove('bg-white','text-[#64748B]');
selected.classList.add('bg-[#3B82F6]','text-white','font-semibold');

currentStatus=id;

if(id=="interview-filter-btn"){
    alljobsSection.classList.add('hidden');
    filterSection.classList.remove('hidden');
}else if(id=="all-filter-btn"){
    alljobsSection.classList.remove('hidden');
    filterSection.classList.add('hidden');
}else if(id=="rejected-filter-btn"){
    alljobsSection.classList.add('hidden');
    filterSection.classList.remove('hidden');
    renderRejected();
}

}

mainContainer.addEventListener('click',function(event){
  
if(event.target.classList.contains('interview-btn')){
    const parentNode=event.target.parentNode.parentNode;
    const jobName=parentNode.querySelector('.jobName').innerText;
    const role=parentNode.querySelector('.role').innerText;
    const salary=parentNode.querySelector('.salary').innerText;
    const application=parentNode.querySelector('.application').innerText;
    const notes=parentNode.querySelector('.notes').innerText;
     parentNode.querySelector('.application').innerText="Interview";

    const cardInfo ={
        jobName,
        role,
        salary,
        application:"Interview",
        notes
    }

    const jobExist = interviewList.find(item=> item.jobName==cardInfo.jobName);
    parentNode.querySelector('.application').innerText="Interview";
    if(!jobExist){
        interviewList.push(cardInfo);
    }
    rejectedList=rejectedList.filter(item=> item.jobName !=cardInfo.jobName);
    if(currentStatus=="interview-filter-btn"){
        renderInterview();
    }
    calculateCount();
    
}else if(event.target.classList.contains('rejected-btn')){
    const parentNode=event.target.parentNode.parentNode;
    const jobName=parentNode.querySelector('.jobName').innerText;
    const role=parentNode.querySelector('.role').innerText;
    const salary=parentNode.querySelector('.salary').innerText;
    const notes=parentNode.querySelector('.notes').innerText;

    parentNode.querySelector('.application').innerText="Rejected";

    const cardInfo ={
        jobName,
        role,
        salary,
        application:"Rejected",
        notes
    }

    const jobExist = rejectedList.find(item=> item.jobName==cardInfo.jobName);

    if(!jobExist){
        rejectedList.push(cardInfo);
    }
    interviewList=interviewList.filter(item=> item.jobName !=cardInfo.jobName);
    
    calculateCount();
    renderRejected();
}
})

function renderInterview(){
    filterSection.innerHTML='';
    for(let interview of interviewList){
        let div=document.createElement('div');
        div.className="card flex justify-between p-6 bg-white rounded-lg mb-4";
        div.innerHTML=`
            <!-- Main part 1 -->
<div class="space-y-5">
<!-- Part 1 -->
<div>
    <p class="jobName text-[#002C5C] text-[18px] font-semibold mb-1">${interview.jobName}</p>
    <p class="role text-[#64748B] text-[16px]">${interview.role}</p>
    <p class="salary mt-5 text-[#64748B] text-[14px]">${interview.salary}</p>
</div>

<!-- Part 2 -->
<div>
    <p class="application text-[#10B981] text--[14px] font-medium inline-block py-3 px-2 rounded-sm bg-[#EEF4FF]">${interview.application}</p>
    <p class="notes mt-2 text-[#323B49] text-[14px]">${interview.notes}</p>
</div>
<!-- Part 3 -->
<div class="flex gap-2">
    <button class="interview-btn text-[14px] font-semibold px-3 py-2 rounded-sm border text-[#10B981] ">INTERVIEW</button>
     <button class="rejected-btn text-[14px] font-semibold px-3 py-2 rounded-sm border text-[#EF4444]">REJECTED</button>

</div>
</div>
<!-- Main part 2 -->
  <div >
        <button class="btn-delete"><img src="./Vector.png" alt=""></button>
    </div>
        `
    filterSection.appendChild(div);
    }

}

function renderRejected(){
    filterSection.innerHTML='';
    for(let rejected of rejectedList){
        let div=document.createElement('div');
        div.className="card flex justify-between p-6 bg-white rounded-lg mb-4";
        div.innerHTML=`
            <!-- Main part 1 -->
<div class="space-y-5">
<!-- Part 1 -->
<div>
    <p class="jobName text-[#002C5C] text-[18px] font-semibold mb-1">${rejected.jobName}</p>
    <p class="role text-[#64748B] text-[16px]">${rejected.role}</p>
    <p class="salary mt-5 text-[#64748B] text-[14px]">${rejected.salary}</p>
</div>

<!-- Part 2 -->
<div>
    <p class="application  text-[#EF4444]text--[14px] font-medium inline-block py-3 px-2 rounded-sm bg-[#EEF4FF]">${rejected.application}</p>
    <p class="notes mt-2 text-[#323B49] text-[14px]">${rejected.notes}</p>
</div>
<!-- Part 3 -->
<div class="flex gap-2">
    <button class="interview-btn text-[14px] font-semibold px-3 py-2 rounded-sm border text-[#10B981] ">INTERVIEW</button>
     <button class="rejected-btn text-[14px] font-semibold px-3 py-2 rounded-sm border text-[#EF4444]">REJECTED</button>

</div>
</div>
<!-- Main part 2 -->
  <div >
        <button class="btn-delete"><img src="./Vector.png" alt=""></button>
    </div>
        `
    filterSection.appendChild(div);
    }

}