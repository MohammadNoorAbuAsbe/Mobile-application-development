export default function LikeDisplay(props) {
  return (
    <div>
      <p>Likes: {props.likeCount}</p>

      <p>
        {props.isLiked 
          ? "סימנת לייק לפוסט זה"
          : "עדיין לא סימנת לייק לפוסט הזה"
        }
      </p>
    </div>
  );
}
