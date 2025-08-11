

const DarkModeToggle =({darkMode,setDarkMode})=>{

    return(
        <>
            <button className="bg-blue-500 text-black px-5 py-3 rounded -xl hover:bg-blue-300"
                onClick={()=>setDarkMode(!darkMode)}
            >{darkMode? "Bright Mode":"Dark Mode"}</button>
        </>
    );

}


export default DarkModeToggle