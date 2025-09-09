const Contact = () => {
    return (
        <div className="container text-start">
            <br/>
            <div className="col-md-6" style={{border: '1px solid #ddd',  margin: 'auto', padding:'10px'}}>

                <h3>Contact Form</h3>
                <div className="form-group">
                    <label htmlFor="exampleInputEmail1">Name</label>
                    <input
                        type="text"
                        className="form-control"
                    />
                    
                </div><br/>
                <div className="form-group">
                    <label htmlFor="exampleInputEmail1">Email address</label>
                    <input
                        type="email"
                        className="form-control"
                        id="exampleInputEmail1"
                        aria-describedby="emailHelp"
                    />
                   
                </div><br/>
                <div className="form-group">
                    <label htmlFor="exampleInputPassword1">Message</label>
                    <textarea
                        className="form-control"                  
                    ></textarea>
                </div><br/>
                <div className="form-group">
                    <label htmlFor="exampleInputEmail1">Attachment</label>
                    <input
                        type="file"
                        className="form-control"
                    />
                    
                </div>
                <br/>
                <button type="submit" className="btn btn-primary">
                    Send Mail
                </button>
            </div>
        </div>
    );
};

export default Contact;