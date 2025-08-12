import ky from "ky";
import styles from "./page.module.css";

const apiClient = ky.create({
  hooks: {
    afterResponse: [
      (response) => {
        void response.blob() // Uncomment to test response hanging
      }
    ]
  }
});

async function fetchPosts() {
  return await apiClient.get('https://dummyjson.com/posts').json();
}

async function addPost() {
  return await apiClient.post('https://dummyjson.com/posts/add', {
    json: {
      title: "foo",
      body: "bar",
      userId: 1
    }
  }).json();
}

async function fetchData() {
  return await fetchPosts();
  // return await addPost(); // Uncomment to test POST request
}

export default async function Home() {
  const data = await fetchData();
  console.log(data);

  return (
    <div className={styles.page}>
      Just a page
    </div>
  );
}
