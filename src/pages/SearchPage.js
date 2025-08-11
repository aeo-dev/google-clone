import React, { useState } from 'react'
import { useStateValue } from '../StateProvider'
import './SearchPage.css'
import useGoogleSearch from '../useGoogleSearch'
import { Link } from "react-router-dom"
import Search from '../components/Search'
import Result from '../components/Result'
import { Button } from "@material-ui/core"
import SearchIcon from '@material-ui/icons/Search'
import DescriptionIcon from '@material-ui/icons/Description'
import ImageIcon from '@material-ui/icons/Image'
import LocalOfferIcon from '@material-ui/icons/LocalOffer'
import RoomIcon from '@material-ui/icons/Room'
import MoreVertIcon from '@material-ui/icons/MoreVert'

function SearchPage() {
    const [{ term }, dispatch] = useStateValue();
    const { data } = useGoogleSearch(term);
    const [filter, setFilter] = useState("all");

    return (
        <div className='searchPage'>
            <div className='searchPage__header'>
                <Link to='/'>
                    <img className="searchPage__logo"
                    src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_272x92dp.png"/>
                </Link>
                <div className='searchPage__headerBody'>
                    <Search hideButtons />
                    <div className='searchPage__options'>
                        <div className='searchPage__optionsLeft'>
                            <div className='searchPage__option'>
                                <Button onClick={() =>{ setFilter("all") }}>
                                    <SearchIcon />
                                    <Link >All</Link>
                                </Button>
                            </div>
                            <div className='searchPage__option'>
                                <Button onClick={() =>{ setFilter("images") }}>
                                    <ImageIcon />
                                    <Link >Images</Link>
                                </Button>
                            </div>
                            <div className='searchPage__option'>
                                <Button>
                                    <DescriptionIcon />
                                    <Link >News</Link>
                                </Button>
                            </div>
                            <div className='searchPage__option'>
                                <Button>
                                    <LocalOfferIcon />
                                    <Link >Shopping</Link>
                                </Button>
                            </div>
                            <div className='searchPage__option'>
                                <Button>
                                    <RoomIcon />
                                    <Link >Maps</Link>
                                </Button>
                            </div>
                            <div className='searchPage__option'>
                                <Button>
                                    <MoreVertIcon />
                                    <Link >More</Link>
                                </Button>
                            </div>
                        </div>
                        <div className='searchPage__optionsRight'>
                            <div className='searchPage__option'>
                                <Button>
                                    <Link >Settings</Link>
                                </Button>
                            </div>
                            <div className='searchPage__option'>
                                <Button>
                                    <Link >Tools</Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <Result data={data} term={term} filter={filter}/>
        </div>
    )
}

export default SearchPage
