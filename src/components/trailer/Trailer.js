import { useParams } from "react-router-dom";
import React, { useState, useEffect } from "react";
import ReactPlayer from 'react-player';
import './Trailer.css';

const Trailer = () => {
    let params = useParams();
    let key = params.ytTrailerId;

    const [playing, setPlaying] = useState(true);

    useEffect(() => {
        setPlaying(true);
        return () => {
            setPlaying(false);
        };
    }, [key]);

    console.log('Trailer ID:', key);
    console.log('Video URL:', `https://www.youtube.com/watch?v=${key}`);

    const handleError = (e) => {
        console.error('ReactPlayer error:', e);
    };

    return (
        <div className="react-player-container">
            {(key != null) ? (
                <ReactPlayer
                    key={key}
                    controls={true}
                    playing={playing}
                    muted={false}
                    url={`https://www.youtube.com/watch?v=${key}`}
                    width='100%'
                    height='100%'
                    onError={handleError}
                />
            ) : (
                <p>Trailer not available</p>
            )}
        </div>
    )
}

export default Trailer;
