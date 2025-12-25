import ProfileCircle from "../../../../components/profileCircle";

const Student = ({ name }) => {
    
    return (
    <>
    <div className="student-details">
      <div>
        {<ProfileCircle initials={name.split(" ").map((n)=>n[0]).join("").toUpperCase()}/>}
      </div>
      <div>
        <p>{name}</p>
      </div>
    </div>
    </>
  );
};

export default Student;
