import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

export default function About(props) {
    // Dynamic styling based on whether mode is 'dark' or 'light'
    let myStyle = {
        color: props.mode === 'dark' ? 'white' : '#042743',
        backgroundColor: props.mode === 'dark' ? 'rgb(36 74 104)' : 'white',
        border: '1px solid',
        borderColor: props.mode === 'dark' ? 'white' : '#042743'
    };

    return (
        <>

        <Navbar/>


        <div className="container pb-3" style={{ color: props.mode === 'dark' ? 'white' : '#042743' }}>
            <h1 className="my-3">About Us</h1>
            <div className="accordion" id="accordionExample">
                
                {/* Section 1 */}
                <div className="accordion-item" style={myStyle}>
                    <h2 className="accordion-header" id="headingOne">
                        <button className="accordion-button" type="button" style={myStyle} data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                            <strong>Analyze Your Text</strong>
                        </button>
                    </h2>
                    <div id="collapseOne" className="accordion-collapse collapse show" aria-labelledby="headingOne" data-bs-parent="#accordionExample">
                        <div className="accordion-body">
                            TextUtils gives you a way to analyze your text quickly and efficiently. Be it word count, character count, or formatting your sentences exactly how you need them.
                        </div>
                    </div>
                </div>

                {/* Section 2 */}
                <div className="accordion-item" style={myStyle}>
                    <h2 className="accordion-header" id="headingTwo">
                        <button className="accordion-button collapsed" type="button" style={myStyle} data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                            <strong>Free to Use</strong>
                        </button>
                    </h2>
                    <div id="collapseTwo" className="accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#accordionExample">
                        <div className="accordion-body">
                            TextUtils is a free character counter tool that provides instant character count & word count statistics for a given text. TextUtils reports the number of words and characters. Thus it is suitable for writing text with word/character limits.
                        </div>
                    </div>
                </div>

                {/* Section 3 */}
                <div className="accordion-item" style={myStyle}>
                    <h2 className="accordion-header" id="headingThree">
                        <button className="accordion-button collapsed" type="button" style={myStyle} data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                            <strong>Browser Compatible</strong>
                        </button>
                    </h2>
                    <div id="collapseThree" className="accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#accordionExample">
                        <div className="accordion-body">
                            This word counter software works in any web browser such as Chrome, Firefox, Internet Explorer, Safari, and Opera. It suits to count characters in Facebook, blogs, books, Excel documents, PDF documents, essays, etc.
                        </div>
                    </div>
                </div>

            </div>
        </div>


        <Footer/>

        </>
    );
}