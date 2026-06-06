const  dosomething=async ()=>{
try {
    const reponse=await fetch("");
    if(!reponse.ok) throw new Error("couldn't connect")
} catch (error) {
    console.log(err)
}
}

