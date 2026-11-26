import ButtonComponent from "./button";

const Contact = async () => {
  console.log("Hey, is this in server or client");

  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts = await response.json();
  console.log(posts);
  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Contact Page</h1>
      <ButtonComponent />
    </div>
  );
};

export default Contact;
