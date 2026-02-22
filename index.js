let pass = document.getElementById("main");

function show () {
    let num = [1,2,3,4,5,6,7,8,9,'!','@','#','$','%','^','&','*','(',')','-','+','/','?','<','>','A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z','a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z'];
    let sort = num.sort(() => Math.random() - 0.5);
    let limit = num.length = 10;
    pass.innerHTML = sort.slice(0, limit).join('');
}