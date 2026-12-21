const Card = (props) => {
    console.log(props);
  return (
    <div>
      <a href={props.ele.download_url}>
        <div className="h-45 w-50">
          <img
            className="h-full w-full object-cover rounded-2xl"
            src={props.ele.download_url}
            alt={props.ele.author}
          />
        </div>
        <div className="font-bold text-lg">{props.ele.author}</div>
      </a>
      
    </div>
  );
};

export default Card;
