<template>
	<NuxtLink to="/" class="logo-wrapper">
		<img class="logo" src="@/assets/logos/logo.png" alt="Хрумхрум" />
    <span class="name">ХрумХрум</span>
	</NuxtLink>
</template>

<style lang="scss" scoped>
.logo-wrapper {
  display: flex;
  align-items: center;
}
.logo {
	width: 60px;
	height: auto;
}
.name {
  display: inline-block;
  margin-left: 8px;
  font-size: 18px;
  letter-spacing: 1.5px;
  font-weight: 700;
}
</style>
