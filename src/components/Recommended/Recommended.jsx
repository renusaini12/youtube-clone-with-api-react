import React, { useState, useEffect } from "react";
import "./Recommended.css";
import { API_KEY, value_converter } from "../../data";
import moment from "moment";
import { Link } from "react-router-dom";

const Recommended = ({ categoryId }) => {
  const [apiData, setApiData] = useState([]);

  // 🔹 Fetch Data from YouTube API
  const fetchData = async () => {
    const relatedVideo_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&chart=mostPopular&regionCode=US&videoCategoryId=${categoryId}&maxResults=12&key=${API_KEY}`;

    await fetch(relatedVideo_url)
      .then((res) => res.json())
      .then((data) => setApiData(data.items || []))
      .catch((err) => console.error("Error fetching videos:", err));
  };

  useEffect(() => {
    fetchData();
  }, [categoryId]);

  return (
    <div className="recommended">
      <h3>Recommended</h3>

      <div className="side-video-list">
        {apiData.length > 0 ? (
          apiData.map((item, index) => (
            <Link
              to={`/video/${item.snippet.categoryId}/${item.id}`}
              className="vid-list"
              key={index}
            >
              <img
                src={item.snippet.thumbnails.medium.url}
                alt={item.snippet.title}
              />
              <div className="vid-info">
                <h4>{item.snippet.title.slice(0, 60)}</h4>
                <p>{item.snippet.channelTitle}</p>
                <p>
                  {value_converter(item.statistics.viewCount)} Views •{" "}
                  {moment(item.snippet.publishedAt).fromNow()}
                </p>
              </div>
            </Link>
          ))
        ) : (
          <p>Loading recommended videos...</p>
        )}
      </div>
    </div>
  );
};

export default Recommended;
