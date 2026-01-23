function funlaunchBrowser(browser){
    if(browser== "Chrome"){
        console.log("Chrome Browser");
    }
    else{
        console.log("Not Chrome Browser");
    }
}
function funrunTests(type){
    switch(type){
        case "smoke":
            console.log("Smoke Testing")
            break
        case "sanity":
            console.log("Sanity Testing")
            break
        case "regression":
            console.log("Regression Testing")
            break
        default:
            console.log("Default Smoke Testing")
            break
            
    }



}
funlaunchBrowser('Chrome')
funlaunchBrowser('Edge')


funrunTests('smoke')
funrunTests('sanity')
funrunTests('regression')
funrunTests('null')