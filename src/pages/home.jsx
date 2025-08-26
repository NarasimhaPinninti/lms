function Home(){
    return (<div>
        <div className="mx-auto">
        <div className=" container-fluid bg-light py-4" id="pos" style={{height:"240px"}}>
            <div  className=" d-flex justify-content-between">
                 <img src="image.png" style={{height:"100px",width:"100px"}}></img>
                 <h1 className="text-danger fw-bold" style={{marginLeft:"50px"}}>Welcome To lms</h1>
                
                 
                <div className="d-inline-flex gap-0">
                    <button className="btn btn-light" style={{height:"30px"}}>Go to Cart</button>
                    <button className="btn btn-outline-success" style={{height:"30px"}}>LogIn</button>
                </div>
            </div>
            <div>
            <h1 className="text-center">What You Want to Learn</h1>
            </div>
            <div className="d-flex justify-content-center align-items-center" role="search">
                <input className="form-control w-50" type="search" placeholder="search" ></input>
                <span> <button className="btn btn-outline-secondary mt-1 m-2" type="submit">search</button></span>
               
              </div>
                
        </div>
        
        <div className="container container-fluid bg-light my-4">
        <h3 >Featured categories</h3>
        <div className="">
            <div className="row w-100 text-center ">
                <div className= "col-md-3 col-sm-6 mb-4 ">
                    <div className="bg-light border border-3 border-primary-subtle text-dark">
                         <img src="development.jpg" className="card-img-top" style={{height:"150px",marginRight:"5px"}}/>
                         <h2>Development</h2>
                    </div>
                </div>
                <div className="col-md-3 col-sm-6 mb-4 ">
                    <div className="bg-light border border-primary-subtle border-3">
                        <img src="business-.jpg" className="card-img-top" style={{height:"150px",marginRight:"5px"}}/>
                        <h2>Business</h2>
                    </div>
                </div>
                 <div className="col-md-3 col-sm-6 mb-4 ">
                    <div className="bg-light border border-3 border-primary-subtle text-dark">
                        <img src="design.jpeg " className="card-img-top " style={{height:"150px",marginRight:"20px"}}/>
                        <h2>Design</h2>
                    </div>
                </div>
                <div className="col-md-3 col-sm-6 mb-4">
                    <div className="bg-light border border-primary-subtle border-3 text-dark">
                         <img src="image.png" className="card-img-top" style={{height:"150px",marginRight:"5px"}}/>
                         <h2>It & Software</h2>
                    </div>
                    </div>
                </div>
                </div>
            </div>
            </div>


                {/* <div className="container  my-4">
                 <h3>Trending now</h3>
                 <div className="row text-center">
                 <div className="col-md-3  mb-3">
                    <div className="bg-light text-white p-5 border border-primary">Development</div>
                    <p>AI is trending now</p>
                    <p>****</p>
                </div>
                <div className="col-md-3 mb-3">
                    <div className="bg-light border border-primary text-dark p-5">integration
                    </div>
                </div>
                 <div className="col-md-3  mb-3">
                    <div className="bg-light border border-primary text-dark p-5">Design</div>
                </div>
                <div className="col-md-3 mb-3">
                    <div className="bg-light border border-primary text-dark p-5">Sodtware

                    </div>
                </div>
                </div>
                </div>
                </div>
                */}

            <div className=" container container-fluid bg-light my-4">

               <h3>Trending now</h3>


            <div className="">
                <div className="row w-100">
                    <div className="col-md-3 col-sm-6 mb-4">
                        <div className="card border-3 border-subtle" >
                            <img  src="/ai&ml.jpg" style={{height:"150px"}}></img>
                            <h3 className="fw-bold">AI&ML</h3>
                            <h4 className="text-success">**** </h4>

                        </div>
                    </div>
              <div className="col-md-3 col-sm-6 mb-4">
                    <div className="card border-3 border-subtle">
                        <img  src="dataScience.jpg" style={{height:"150px"}}></img>
                        <h3 className="fw-bold">DataScience</h3>
                        <h4 className="text-success">**** </h4>
              </div>

            </div>
             <div className="col-md-3 col-sm-6 mb-4">
                <div className="card border-3 border-subtle" >
                    <img  src="multi-cloud.jpg" style={{height:"150px"}}></img>
                    <h3 className="fw-bold">Multi-Cloud</h3>
                    <h4 className="text-success">**** </h4>
             </div>

            </div>
             <div className="col-md-3 col-sm-6 mb-4">
                <div className="card border-3 border-subtle" >
                    <img  src="devops.png" style={{height:"150px"}}></img>
                    <h3 className="fw-bold">Aws-Devops</h3>
                    <h4 className="text-success">**** </h4>
             </div>

            </div>
         </div>
         </div>
         </div>


         <div className="container">

         <div className="row w-100">
            <div className="col-md-4 col-sm-6 mb-4">
                <div className="card">


         {/* <div className="container container-fluid bg-light gap-5 d-flex justify-content-center align-item-center"> */}
            <img src="image.png" style={{height:"300px"}}></img>
            
            </div>
            </div>
            <div className="col-md-8 col-sm-6 mb-4">
            <h3>this is the field for loaiding the reviews ratings and feebacks from the people who are review the courses in our portal</h3>
            </div>
            </div>


         <h2  className="text-center fw-bold">Become an Instructor</h2>
         <div className=" d-flex justify-content-center align-item-center">
      

         <button className="btn btn-outline-primary">Start Teaching Today</button>
         </div>
         <span></span>
         <span></span>    
         </div> 

        

    </div>)
}
export default Home