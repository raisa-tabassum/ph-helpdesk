import Container from "./components/Container";
const Toggles_Btn = ({toggleStatus, setToggleStatus}) => {
    const btns = ["All","Pending","Submitted","Reviewed"]
    return (
     <Container>
       <div className="text-right mb-[50px]">
        {btns.map((btn, index)=>{
            console.log(btn);
            console.log(index);
            return(
                <button key={index} onClick={()=>setToggleStatus(btn)} className={`${index == 0 && "rounded-l-md"} ${index == btns.length - 1 && "rounded-r-md"} toggle-btn ${toggleStatus == btn && "!bg-purple-500 !text-white"}`}>{btn}</button>
            )
        })}
       </div>
     </Container>
    );
};

export default Toggles_Btn;