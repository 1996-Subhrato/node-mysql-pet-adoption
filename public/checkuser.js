async function checkuser() {

    var res = await fetch('/user/token');
    res = await res.json();
    var html = ``;
    if (res.error) {
        html += `<a class="nav-link dropdown-toggle" href="" id="navbarDropdown2" role="button" data-bs-toggle="dropdown"
           aria-expanded="false">
            User
        </a>
        <ul class="dropdown-menu" aria-labelledby="navbarDropdown2">
            <li class="dropdown-item"><a href="/user/login">Login</a></li>
            <li class="dropdown-item"><a href="/user/signup">Signup</a></li>
        </ul>
        `;
    } else {
        html += `<a href="/user/dashboard" class="nav-link">My Account</a>`;
    }
    document.getElementById('checkLogin').innerHTML = html;
}