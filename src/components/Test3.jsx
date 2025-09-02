function test3(){
    function handleClick(){
        alert("U click!! ");
    }
    const handleNewclick=()=>{
        alert("U click arrow function");
    }
    return(
        <div className="d-flex justify-content-center">
            <button
            type="button"
            className="btn btn-success"
            onClick={()=> handleClick()}
            >click</button>
            <button
            type="button"
            className="btn btn-bg-primary"
            onClick={handleClick}
            >click</button>
        </div>
    )
}