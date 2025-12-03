<template>
  <div class="container" v-if="review">
    <h2>{{ review.attributes.title }}</h2>
    <p><strong>Category:</strong> {{ review.attributes.category }}</p>
    <p><strong>Rating:</strong> {{ review.attributes.rating }}</p>
    <div v-html="review.attributes.content"></div>
    <img v-if="review.attributes.image.data" :src="review.attributes.image.data.attributes.url" />
    <router-link to='/'>Back</router-link>
  </div>
</template>

<script>
import axios from 'axios'
export default {
  data() { return { review: null } },
  mounted() {
    const id = this.$route.params.id
    axios.get(`http://localhost:1337/api/reviews/${id}?populate=*`)
      .then(res => this.review = res.data.data)
      .catch(err => console.error(err))
  }
}
</script>