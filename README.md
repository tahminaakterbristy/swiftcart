<!-- ১ -->

1.a.undefined -যখন কোনো ভ্যারিয়েবল declare করা হয় কিন্তু value assign করা হয়নি।
b.null - মান intentionally empty set করার জন্য।

<!-- ২ -->
2.a.map() - Array-এর সব element নিয়ে নতুন array create করে।
b.forEach() - শুধু array-এর উপরে loop চালায়, return করে না।

<!-- ৩ -->
3.a.== দিয়ে value compare করে, type ignore করে।
b.=== দিয়ে value + type দুইই compare করে।

<!-- ৪ -->
4.a.async/await - asynchronous কাজকে synchronous style এ লেখার সুবিধা দেয়।
এবং এটি code clean এবং readable করে, promise chain এর ঝামেলা কমায়।

<!-- ৫ -->
5.a.Global Scope - Variable সব জায়গা থেকে accessable।
b.Function Scope - Variable শুধু function এর ভিতরে accessable।
c.Block Scope - {} এর ভিতরে declare করা variable শুধু ওই block এ accessable।