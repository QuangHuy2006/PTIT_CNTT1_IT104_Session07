class User {
  id: number;
  posts: Post[] = [];
  followers: User[] = [];
  constructor(id: number) {
    this.id = id;
  }
  createPost(post: Post) {
    this.posts.push(post);
  }
  comment(post: Post, comment: Comment) {
    post.comments.push(comment);
  }
  follow(follower: User) {
    this.followers.push(follower);
  }
  likePost(post: Post, user: User) {
    post.likes.push(user);
  }
  viewFeed() {
    this.followers.forEach((follow) => {
      follow.posts.forEach((post) => {
        console.log(
          `Id: ${post.id},Content: ${post.content},Likes: ${post.likes},Comments: ${post.comments},`
        );
      });
    });
  }
}
class Post {
  id: number;
  likes: User[] = [];
  comments: Comment[] = [];
  userId: number;
  content: string;
  constructor(id: number, userId: number, content: string) {
    this.id = id;
    this.userId = userId;
    this.content = content;
  }
  addLike(user: User) {
    this.likes.push(user);
  }
  addComment(comment: Comment) {
    this.comments.push(comment);
  }
}
class Comment {
  id: number;
  userId: number;
  content: string;
  replies: string[] = [];
  constructor(id: number, userId: number, content: string) {
    this.id = id;
    this.content = content;
    this.userId = userId;
  }
  addReply(comment: string) {
    this.replies.push(comment);
  }
}
