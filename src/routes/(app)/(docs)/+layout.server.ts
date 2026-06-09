import type { LayoutServerLoad } from './$types';

function isAdmin(role: string | null | undefined): boolean {
	return !!role && role.split(',').includes('admin');
}

export const load: LayoutServerLoad = ({ locals }) => {
	return {
		isAdmin: isAdmin(locals.user?.role)
	};
};
