const users = [
  {
    name: "Aarav Sharma",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    description: "A passionate software developer who loves building web apps.",
    profession: "Software Engineer",
    tags: ["JavaScript", "Web Development", "React", "Problem Solving"]
  },
  {
    name: "Priya Verma",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    description: "Creative designer with a strong eye for modern UI/UX.",
    profession: "UI/UX Designer",
    tags: ["UI Design", "UX Research", "Figma", "Creativity"]
  },
  {
    name: "Rahul Mehta",
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
    description: "Data-driven thinker who enjoys working with big data.",
    profession: "Data Analyst",
    tags: ["Data Analysis", "Python", "SQL", "Statistics"]
  },
  {
    name: "Neha Kulkarni",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
    description: "Digital marketer focused on brand growth and SEO.",
    profession: "Digital Marketer",
    tags: ["SEO", "Content Marketing", "Social Media", "Analytics"]
  },
  {
    name: "Karan Patel",
    img: "https://images.unsplash.com/photo-1527980965255-d3b416303d12",
    description: "Mobile app developer specializing in Android and Flutter.",
    profession: "Mobile App Developer",
    tags: ["Android", "Flutter", "Firebase", "App Development"]
  }
];

var sum=''
users.forEach(function(elem){
    sum=sum+`<div class="card">
        <img src="${elem.img}" alt="" >  
        <h3> ${elem.name}</h3>
        <h4>${elem.profession}</h4>
        <p>${elem.description}</p>  
        </div>`;

})
 var main =document.querySelector('main')
main.innerHTML=sum;

