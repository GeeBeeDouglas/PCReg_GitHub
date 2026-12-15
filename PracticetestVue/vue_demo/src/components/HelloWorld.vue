<template>
  <div class="hello-container">
    <h1>Hello World! 🎉</h1>
    <p>Congratulations, you have logged in successfully!</p>
    
    <!-- Action buttons container -->
    <div class="button-container">
      <button @click="goBack" class="btn">Return to login page</button>
</div>
 <div class="button-container">
      <button @click="openCourseAPI" class="btn">Open Course API</button>
       </div>
<div class="button-container">
  <button @click="fetchCourses" class="btn" :disabled="loading">
    {{ loading ? 'Loading...' : 'Load Courses' }}
  </button>

</div>
<!-- Course loading status -->
<p v-if="statusMessage">{{ statusMessage }}</p>

<!-- Course Table -->
<h2 v-if="hasSearched">Course List</h2>

<table v-if="courses.length > 0" class="course-table">
  <thead>
    <tr>
      <th>ID</th>
      <th>Course Code</th>
      <th>Course Title</th>
    </tr>
  </thead>

  <tbody>
    <tr v-for="course in courses" :key="course.id">
      <td>{{ course.id }}</td>
      <td>{{ course.code }}</td>
      <td>{{ course.title }}</td>
    </tr>
  </tbody>
</table>

<!-- Empty State -->
<div v-else-if="hasSearched">
  <p>No courses found in the database.</p>
</div>

<!-- Initial State -->
<div v-else-if="!statusMessage">
  <p>Click the button to load courses.</p>
</div>


</div>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { ref } from 'vue';

const router = useRouter();
// Reactive state variables
const courses = ref([]);
const loading = ref(false);
const statusMessage = ref('');

const hasSearched = ref(false);

// Navigate back to login
const goBack = () => {
  localStorage.clear();
  router.push('/');
}
const openCourseAPI = () => {
  window.open('http://localhost:8080/api/courses', '_blank');
}
const fetchCourses = async () => {
  loading.value = true
  statusMessage.value = ''
  hasSearched.value = false

  try {
    const response = await fetch('/api/courses')

    if (response.status === 204) {
      courses.value = []
      hasSearched.value = true
      return
    }

    if (!response.ok) {
      throw new Error('HTTP error! Status: ${response.status}')
    }

    const data = await response.json()
    courses.value = data
    hasSearched.value = true

  } catch (error) {
    console.error('Error fetching courses:', error)
    courses.value = []
    statusMessage.value = 'Failed to load courses. Please check if the backend is running.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.hello-container {
  padding: 40px;
  text-align: center;
}

.button-container {
  display: flex;
  gap: 15px;
  justify-content: center;
  padding: 20px 0;
}

.btn {
  padding: 8px 16px;
  cursor: pointer;
}

.course-table {
  width: 100%;
  border-collapse: collapse;
  margin: 15px auto;
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.course-table th,
.course-table td {
  border: 1px solid #ddd;
  padding: 12px;
  text-align: left;
}

.course-table th {
  background-color: #e8f0fe;
  color: #243b53;
}

.course-table tbody tr:nth-child(even) {
  background-color: #f7f9fc;
}

.course-table tbody tr:hover {
  background-color: #eef5ff;
}

</style>


