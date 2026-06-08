<script lang="ts">
	import { enhance } from '$app/forms';
	import type { PageData, ActionData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();
</script>

<svelte:head><title>Admin · CCA Guide</title></svelte:head>

<div class="text-foreground mx-auto max-w-3xl space-y-10 px-4 py-10">
	<header>
		<h1 class="text-2xl font-semibold tracking-tight">Admin</h1>
		<p class="text-muted-foreground mt-1 text-sm">Manage the invite list and member roles.</p>
	</header>

	{#if form && 'message' in form && form.message}
		<p
			class="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-600"
			role="alert"
		>
			{form.message}
		</p>
	{/if}

	<section class="space-y-3">
		<h2 class="text-lg font-medium">Invite someone</h2>
		<form method="POST" action="?/addInvite" use:enhance class="flex flex-wrap items-end gap-3">
			<label class="min-w-48 flex-1">
				<span class="mb-1 block text-sm font-medium">Email</span>
				<input
					name="email"
					type="email"
					required
					placeholder="someone@example.com"
					class="border-border bg-background focus:border-accent w-full rounded-lg border px-3 py-2 text-sm outline-none"
				/>
			</label>
			<label>
				<span class="mb-1 block text-sm font-medium">Role</span>
				<select name="role" class="border-border bg-background rounded-lg border px-3 py-2 text-sm">
					<option value="member">member</option>
					<option value="admin">admin</option>
				</select>
			</label>
			<button
				type="submit"
				class="bg-accent rounded-lg px-4 py-2 text-sm font-semibold text-white">Add</button
			>
		</form>
	</section>

	<section class="space-y-3">
		<h2 class="text-lg font-medium">Invite list ({data.invites.length})</h2>
		<div class="border-border overflow-hidden rounded-lg border">
			<table class="w-full text-sm">
				<thead class="bg-surface text-muted-foreground text-left">
					<tr>
						<th class="px-3 py-2 font-medium">Email</th>
						<th class="px-3 py-2 font-medium">Role</th>
						<th class="px-3 py-2"></th>
					</tr>
				</thead>
				<tbody>
					{#each data.invites as invite (invite.email)}
						<tr class="border-border border-t">
							<td class="px-3 py-2">{invite.email}</td>
							<td class="px-3 py-2">{invite.role}</td>
							<td class="px-3 py-2 text-right">
								<form method="POST" action="?/removeInvite" use:enhance>
									<input type="hidden" name="email" value={invite.email} />
									<button type="submit" class="text-red-600 hover:underline">Remove</button>
								</form>
							</td>
						</tr>
					{:else}
						<tr
							><td colspan="3" class="text-muted-foreground px-3 py-4 text-center">No invites yet.</td
							></tr
						>
					{/each}
				</tbody>
			</table>
		</div>
	</section>

	<section class="space-y-3">
		<h2 class="text-lg font-medium">Members ({data.users.length})</h2>
		<div class="border-border overflow-hidden rounded-lg border">
			<table class="w-full text-sm">
				<thead class="bg-surface text-muted-foreground text-left">
					<tr>
						<th class="px-3 py-2 font-medium">Name</th>
						<th class="px-3 py-2 font-medium">Email</th>
						<th class="px-3 py-2 font-medium">Role</th>
						<th class="px-3 py-2"></th>
					</tr>
				</thead>
				<tbody>
					{#each data.users as u (u.id)}
						{@const isAdmin = !!u.role?.includes('admin')}
						<tr class="border-border border-t">
							<td class="px-3 py-2">{u.name}</td>
							<td class="px-3 py-2">{u.email}</td>
							<td class="px-3 py-2">{u.role ?? 'member'}</td>
							<td class="px-3 py-2 text-right">
								<form method="POST" action="?/setUserRole" use:enhance>
									<input type="hidden" name="userId" value={u.id} />
									<input type="hidden" name="role" value={isAdmin ? 'member' : 'admin'} />
									<button type="submit" class="text-accent hover:underline">
										{isAdmin ? 'Demote to member' : 'Promote to admin'}
									</button>
								</form>
							</td>
						</tr>
					{:else}
						<tr
							><td colspan="4" class="text-muted-foreground px-3 py-4 text-center">No members yet.</td
							></tr
						>
					{/each}
				</tbody>
			</table>
		</div>
	</section>
</div>
