<template>
	<div class="footer">
		<Container class="content">
			<div class="logo">
				<Logo />
				<p class="description">
					©2025 Copyright. All rights reserved.
				</p>
			</div>

			<nav class="menu">
				<NuxtLink to="/">Акции</NuxtLink>
				<NuxtLink to="/menu">Меню</NuxtLink>
				<NuxtLink to="/about">О нас</NuxtLink>
			</nav>
		</Container>
	</div>
</template>

<style lang="scss" scoped>
.footer {
	width: 100%;
	background-color: $background-accent;
	display: flex;
	justify-content: center;

	.content {
		width: 100%;
		display: flex;
		justify-content: space-between;

		.logo {
			display: flex;
			flex-direction: column;

			.description {
				color: $text-secondary;
				margin-top: 20px;
				line-height: 25px;
			}
		}

		.menu {
			display: flex;
			flex-direction: column;

			.title {
				color: $text-primary;
				font-weight: 500;
				margin-bottom: 20px;
			}

			a {
				cursor: pointer;
				color: $text-secondary;

				&:not(:last-child) {
					margin-bottom: 10px;
				}

				&:hover {
					opacity: 0.8;
				}

				&.router-link-exact-active {
					cursor: default;
					opacity: 1;
					color: $text-accent;
				}
			}
		}
	}
}
</style>
