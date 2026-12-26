import { Routes } from '@angular/router';
import { AuthGuard } from 'src/app/guards/app.guard';

export const TENANTRoutes: Routes = [
	{ path: 'tenant', loadChildren: () => import('./tenant/tenant.module').then((m) => m.TenantPageModule), canActivate: [AuthGuard] },
	{ path: 'tenant/:id', loadChildren: () => import('./tenant-detail/tenant-detail.module').then((m) => m.TenantDetailPageModule), canActivate: [AuthGuard] },
	{ path: 'subscription-plan', loadChildren: () => import('./subscription-plan/subscription-plan.module').then((m) => m.SubscriptionPlanPageModule), canActivate: [AuthGuard] },
	{
		path: 'subscription-plan/:id',
		loadChildren: () => import('./subscription-plan-detail/subscription-plan-detail.module').then((m) => m.SubscriptionPlanDetailPageModule),
		canActivate: [AuthGuard],
	},
];
