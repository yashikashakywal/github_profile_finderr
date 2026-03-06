const form = document.getElementById("searchForm");

form.addEventListener("submit", function(e){

e.preventDefault();

let username = document.getElementById("username").value;

fetch(`https://api.github.com/users/${username}`)
.then(response => response.json())
.then(data => {

let profile = `
<img src="${data.avatar_url}">
<h2>${data.name}</h2>
<p>Username: ${data.login}</p>
<p>Public Repos: ${data.public_repos}</p>
<p>Followers: ${data.followers}</p>
<a href="${data.html_url}" target="_blank">View Profile</a>
`;

document.getElementById("profile").innerHTML = profile;

})
.catch(() => {
document.getElementById("profile").innerHTML = "User not found";
});

});