import React, { useEffect, useState } from "react";
import {
  BaseHeaderLayout,
  ContentLayout,
  Button,
  Box,
} from "@strapi/design-system";

const HomePage = () => {
  const [logo, setLogo] = useState(null);
  const [file, setFile] = useState(null);

  // Lấy logo hiện tại
  useEffect(() => {
    fetch("/cover-image-upload/get")
      .then((res) => res.json())
      .then((data) => setLogo(data.logo));
  }, []);

  const uploadFile = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("files", file);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    const uploaded = await res.json();
    return uploaded[0];
  };

  console.log(file);

  const save = async () => {
    let uploadedFile = logo;

    if (file) {
      uploadedFile = await uploadFile();
    }

    await fetch("/cover-image-upload/update", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ logo: uploadedFile.id }),
    });

    alert("Saved!");
  };

  const backendURL = window.strapi.backendURL;

  return (
    <>
      <BaseHeaderLayout title="Logo Manager" />

      <ContentLayout>
        <Box marginBottom={4}>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files[0])}
          />
        </Box>

        {logo && (
          <img
            src={logo.url.startsWith("http") ? logo.url : backendURL + logo.url}
            alt="logo"
            style={{ width: 160, borderRadius: 8 }}
          />
        )}

        <Box marginTop={4}>
          <Button onClick={save}>Save</Button>
        </Box>
      </ContentLayout>
    </>
  );
};

export default HomePage;
