<script lang="ts">
	import { enhance } from '$app/forms';
	import type { SubmitFunction } from '@sveltejs/kit';
	import type { PageData, ActionData } from './$types';
	import {
		Alert,
		Button,
		Container,
		FormField,
		Heading,
		Input,
		Select,
		Table,
		TableHeader,
		TableBody,
		TableRow,
		TableHead,
		TableCell,
		Text,
		type SelectItemData
	} from '$lib/components/ui';

	let { data, form }: { data: PageData; form: ActionData } = $props();

	let inviteEmail = $state('');
	let inviteRole = $state('member');

	const roleItems: SelectItemData[] = [
		{ value: 'member', label: 'member' },
		{ value: 'admin', label: 'admin' }
	];

	// Clear the controlled fields after a successful add (use:enhance resets the
	// native form, but our bits-ui-bound fields need an explicit reset).
	const addInviteEnhance: SubmitFunction = () => {
		return async ({ result, update }) => {
			await update();
			if (result.type === 'success') {
				inviteEmail = '';
				inviteRole = 'member';
			}
		};
	};
</script>

<svelte:head><title>Admin · CCA Guide</title></svelte:head>

<Container size="lg" class="space-y-10 py-10">
	<header>
		<Heading level={3} as="h1">Admin</Heading>
		<Text size="sm" class="mt-1 text-muted-foreground"
			>Manage the invite list and member roles.</Text
		>
	</header>

	{#if form && 'message' in form && form.message}
		<Alert variant="destructive">{form.message}</Alert>
	{/if}

	<section class="space-y-3">
		<Heading level={5} as="h2">Invite someone</Heading>
		<form
			method="POST"
			action="?/addInvite"
			use:enhance={addInviteEnhance}
			class="flex flex-wrap items-end gap-3"
		>
			<FormField label="Email" class="min-w-48 flex-1">
				<Input
					name="email"
					type="email"
					required
					placeholder="someone@example.com"
					bind:value={inviteEmail}
				/>
			</FormField>
			<FormField label="Role" class="w-40">
				<Select name="role" items={roleItems} bind:value={inviteRole} />
			</FormField>
			<Button type="submit">Add</Button>
		</form>
	</section>

	<section class="space-y-3">
		<Heading level={5} as="h2">Invite list ({data.invites.length})</Heading>
		<Table>
			<TableHeader>
				<TableRow>
					<TableHead>Email</TableHead>
					<TableHead>Role</TableHead>
					<TableHead />
				</TableRow>
			</TableHeader>
			<TableBody>
				{#each data.invites as invite (invite.email)}
					<TableRow>
						<TableCell>{invite.email}</TableCell>
						<TableCell>{invite.role}</TableCell>
						<TableCell class="text-right">
							<form method="POST" action="?/removeInvite" use:enhance>
								<input type="hidden" name="email" value={invite.email} />
								<Button variant="link" size="inline" type="submit" class="text-red-600">
									Remove
								</Button>
							</form>
						</TableCell>
					</TableRow>
				{:else}
					<TableRow>
						<TableCell colspan={3} class="py-4 text-center text-muted-foreground">
							No invites yet.
						</TableCell>
					</TableRow>
				{/each}
			</TableBody>
		</Table>
	</section>

	<section class="space-y-3">
		<Heading level={5} as="h2">Members ({data.users.length})</Heading>
		<Table>
			<TableHeader>
				<TableRow>
					<TableHead>Name</TableHead>
					<TableHead>Email</TableHead>
					<TableHead>Role</TableHead>
					<TableHead />
				</TableRow>
			</TableHeader>
			<TableBody>
				{#each data.users as u (u.id)}
					{@const isAdmin = !!u.role?.includes('admin')}
					<TableRow>
						<TableCell>{u.name}</TableCell>
						<TableCell>{u.email}</TableCell>
						<TableCell>{u.role ?? 'member'}</TableCell>
						<TableCell class="text-right">
							<form method="POST" action="?/setUserRole" use:enhance>
								<input type="hidden" name="userId" value={u.id} />
								<input type="hidden" name="role" value={isAdmin ? 'member' : 'admin'} />
								<Button variant="link" size="inline" type="submit">
									{isAdmin ? 'Demote to member' : 'Promote to admin'}
								</Button>
							</form>
						</TableCell>
					</TableRow>
				{:else}
					<TableRow>
						<TableCell colspan={4} class="py-4 text-center text-muted-foreground">
							No members yet.
						</TableCell>
					</TableRow>
				{/each}
			</TableBody>
		</Table>
	</section>
</Container>
