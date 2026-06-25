import { useState } from "react";

export default function PhotoUpload() {

  const [image,setImage] =
    useState(
      localStorage.getItem(
        "uploadedImage"
      )
    );

  const uploadImage = (e) => {

    const file =
      e.target.files[0];

    const reader =
      new FileReader();

    reader.onload = () => {

      setImage(
        reader.result
      );

      localStorage.setItem(
        "uploadedImage",
        reader.result
      );
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="content">

      <h1>Photo Upload</h1>

      <input
        type="file"
        onChange={uploadImage}
      />

      <br /><br />

      {
        image &&
        <img
          src={image}
          alt=""
          width="400"
          style={{
            borderRadius:"15px"
          }}
        />
      }

    </div>
  );
}