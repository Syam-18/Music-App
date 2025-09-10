<<<<<<< HEAD
<script setup>
</script>
<template>
</template>
<style scoped></style>


=======
<template>
  <div class="app">
    <div class="main-layout">
      <Sidebar />
      <div class="main-content">
        <TopBar />
        <MainContent />
      </div>
    </div>
    <PlayerBar />
  </div>
</template>

<script setup>
import Sidebar from './components/Sidebar.vue'
import TopBar from './components/TopBar.vue'
import MainContent from './components/MainContent.vue'
import PlayerBar from './components/PlayerBar.vue'
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Circular', 'Helvetica Neue', Arial, sans-serif;
  background: #000;
  color: #fff;
  overflow: hidden;
}

.app {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-layout {
  display: flex;
  flex: 1;
  overflow: hidden;
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}
</style>
>>>>>>> master
