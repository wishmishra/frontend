const Profile=()=>{
    const data = JSON.parse(localStorage.getItem('user'));
    return (
    <>
      <h2>My Profile</h2>
      <table style={{ margin: "auto", width: "500px"}} border={1}>
        <tbody>
            <tr>
            <th>Id:</th>
            <td>{data?.id}</td>
          </tr>
          <tr>
            <th>Name:</th>
            <td>{data?.name}</td>
          </tr>
          <tr>
            <th>Email:</th>
            <td>{data?.email}</td>
          </tr>
        </tbody>
      </table>
    </>
  );
};

export default Profile;