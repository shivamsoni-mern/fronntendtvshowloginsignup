// This would typically integrate with your toast/notification system
export const forError = (message: string) => {
  console.error("Error:", message);

};

export const forSuccess = (message: string) => {
  console.log("Success:", message);

};
