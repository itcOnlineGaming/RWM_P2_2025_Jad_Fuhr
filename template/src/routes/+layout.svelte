<script>
	import '../app.css';
</script>

<div class="app">
	<nav class="navbar">
		<div class="nav-container">
			<h2><a href="/">Study Tracker Demo</a></h2>
			<ul>
				<li><a href="/">Home</a></li>
				<li><a href="/demo">Demo</a></li>
				<li><a href="/shop">Shop</a></li>
			</ul>
		</div>
	</nav>
	<main>
		<slot />
	</main>
</div>

<style>
	:global(body) {
		margin: 0;
		padding: 0;
		font-family: system-ui, -apple-system, sans-serif;
	}

	.app {
		display: flex;
		flex-direction: column;
		min-height: 100vh;
	}

	.navbar {
		background-color: #f5f5f5;
		border-bottom: 1px solid #ddd;
		padding: 1rem 0;
	}

	.nav-container {
		max-width: 1200px;
		margin: 0 auto;
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 0 2rem;
	}

	.navbar h2 {
		margin: 0;
		font-size: 1.25rem;
	}

	.navbar a {
		color: #333;
		text-decoration: none;
		font-weight: 600;
	}

	.navbar a:hover {
		color: #667eea;
	}

	ul {
		list-style: none;
		display: flex;
		gap: 2rem;
		margin: 0;
		padding: 0;
	}

	main {
		flex: 1;
		max-width: 1200px;
		margin: 0 auto;
		width: 100%;
		padding: 0 2rem;
	}
</style>
