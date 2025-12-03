<template>
  <div class="container">
    <h1>Review Site</h1>
    <input v-model="search" placeholder="Search reviews..." />
    <ul>
      <li v-for="review in filteredReviews" :key="review.id">
        <router-link :to="`/review/${review.id}`">{{ review.attributes.title }}</router-link>
      </li>
    </ul>
  </div>
</template>

<script>
import axios from 'axios'
export default {
  data() { return { reviews: [], search: '' } },
  computed: {
    filteredReviews() { return this.reviews.filter(r => r.attributes.title.toLowerCase().includes(this.search.toLowerCase())) }
  },
  mounted() {
    axios.get('http://localhost:1337/api/reviews?populate=*')
      .then(res => this.reviews = res.data.data)
      .catch(err => console.error(err))
  }
}
</script>