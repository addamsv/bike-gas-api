function imgGglSaver(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    const decoded = Utilities.base64Decode(data.base64);
    const blob = Utilities.newBlob(decoded, data.mimeType, data.fileName);

    const folder = DriveApp.getFolderById(ENV.IMG_FOLDER_ID);
    const file = folder.createFile(blob);

    // const imgGglId = "1WV_gZ7CBDDZz7WpZVA252uatK9jodvkl";
    // const imgSSrc = ENV.IMG_GGL_BASE_URL + imgGglId;
    // https://lh3.googleusercontent.com/d/1WV_gZ7CBDDZz7WpZVA252uatK9jodvkl
    return {
      status: 'success',
      url: file.getUrl(),
      id: file.getId()
    }

  } catch (error) {
    return {
      status: 'error',
      message: error.toString()
    }
  }
}

if (typeof module !== 'undefined') {
  module.exports = {
    imgGglSaver
  };
}
