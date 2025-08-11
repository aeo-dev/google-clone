import React from 'react'

function Result({data, term, filter}) {
   
    const result = () => {
        switch(filter){
            case "all":
                return (<div>
                    { term && ( 
                        <div className='searchPage__results'>
                            <p className='searchPage__resultCount'>
                                About {data?.searchInformation.formattedTotalResults}  
                                results ({data?.searchInformation.formattedSearchTime} seconds) 
                                for "{term}"
                            </p>
                            {console.log(data)}
                            {data?.items.map(item => {
                                return (
                                    <div className='searchPage__result'>
                                        <a href={item.link}>
                                            {item.pagemap?.cse_image?.length > 0 &&
                                            item.pagemap?.cse_image[0]?.src && (
                                                <img className="searchPage__resultImage"
                                                    src={item.pagemap?.cse_image?.length > 0 &&
                                                    item.pagemap?.cse_image[0]?.src}/>
                                            )}
                                            {item.displayLink} 
                                        </a>
                                        <a href={item.link} className='searchPage__resultTitle'>
                                            <h3>{item.title}</h3> 
                                        </a>
                                        <p className='searchPage__resultSnippet'>
                                            {item.snippet}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>);
                break;
            case "images":
                return (<div>
                    { term && ( 
                        <div className='searchPage__results2 container row ml-5'>
                            {console.log(data)}
                            {data?.items.map(item => {
                                return (
                                    <div className='searchPage__result2 col-3 mt-5'>
                                        <a href={item.link}>
                                            {item.pagemap?.cse_image?.length > 0 &&
                                            item.pagemap?.cse_image[0]?.src && (
                                                <img className="searchPage__resultImages col-12"
                                                    src={item.pagemap?.cse_image?.length > 0 &&
                                                    item.pagemap?.cse_image[0]?.src}/>
                                            )}
                                        </a>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>);
                break;
            default:
                return (<div></div>)
                break;
        }
    }
    
    return result();
}

export default Result
