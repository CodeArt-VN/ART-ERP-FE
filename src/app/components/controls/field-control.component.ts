import { Component, EventEmitter, Input, OnInit, Output, ChangeDetectionStrategy } from '@angular/core';
import { lib } from 'src/app/services/static/global-functions';

@Component({
	selector: 'app-field-control',
	template: `
		@if (field.data) {
			<div class="c-control">
				@if (!(field.type == 'toggle')) {
					<ion-item class="ion-no-padding ion-no-margin" lines="none" [disabled]="field.disabled">
						<ion-label class="ion-text-wrap ">
							<label class=" c-label" [attr.for]="field.labelForId">
								{{ field.label }}
								@if (field.data.ValueObject != null && !field.data._InheritedConfig) {
									<a (click)="reset(field)" class="clickable danger">[reset]</a>
								}
								@if (field.data._InheritedConfig) {
									<a (click)="field.showInherited = !field.showInherited" class="clickable success">[Inherit]</a>
								}
							</label>
							@if (field.remark) {
								<p>{{ field.remark }}</p>
							}
						</ion-label>
					</ion-item>
				}
				@switch (field.type) {
					@case ('select-staff') {
						<ng-select
							[multiple]="field.multiple"
							[items]="field.DataSource | async"
							[typeahead]="field.SearchInput"
							[loading]="field.SearchLoading"
							[virtualScroll]="true"
							(change)="trackChange(field.data)"
							[(ngModel)]="field.data.ValueObject"
							[readonly]="field.disabled"
							class="c-input no-check-dirty"
							[labelForId]="field.labelForId"
							[bindLabel]="field.bindLabel ? field.bindLabel : 'Name'"
							[bindValue]="field.bindValue"
						>
							<ng-template ng-multi-label-tmp let-items="items" let-clear="clear">
								@for (i of items; track i.Id ?? i.Code ?? $index) {
									<ion-chip>
										<ion-avatar><img #img [src]="field.imgPath + i.Code + '.jpg'" (error)="$any($event.target).src = 'assets/avartar-empty.jpg'" loading="lazy" /></ion-avatar>
										<ion-label>{{ i.FullName }}</ion-label>
										<ion-icon (click)="clear(i)" name="close-circle"></ion-icon>
									</ion-chip>
								}
							</ng-template>
							<ng-template ng-option-tmp let-i="item" let-search="searchTerm">
								@if (i) {
									<div>
										<ion-avatar><img #img [src]="field.imgPath + i.Code + '.jpg'" (error)="$any($event.target).src = 'assets/avartar-empty.jpg'" loading="lazy" /></ion-avatar>
										<span [ngOptionHighlight]="search">{{ i.FullName }}</span><br />
										<small
											>#<b
												><span class="important" [ngOptionHighlight]="search">{{ i.Id }} - {{ i.Code }}</span></b
											>
											@if (i.Phone) {
												<span>
													| điện thoại:
													<b [ngOptionHighlight]="search">{{ i.Phone }}</b></span
												>
											}
										</small>
									</div>
								}
							</ng-template>
						</ng-select>
					}
					@case ('select-contact') {
						<ng-select
							[multiple]="field.multiple"
							[items]="field.DataSource | async"
							[typeahead]="field.SearchInput"
							[loading]="field.SearchLoading"
							[virtualScroll]="true"
							(change)="trackChange(field.data)"
							[(ngModel)]="field.data.ValueObject"
							[readonly]="field.disabled"
							class="c-input no-check-dirty"
							[labelForId]="field.labelForId"
							[bindLabel]="field.bindLabel ? field.bindLabel : 'Name'"
							[bindValue]="field.bindValue"
						>
							<ng-template ng-label-tmp let-i="item" let-a="item.Address">
								{{ i.Name }}
								@if (a) {
									<small>
										@if (a.AddressLine1) {
											<span> | {{ a.AddressLine1 }}</span>
										}
										@if (a.Ward) {
											<span>, {{ a.Ward }}</span>
										}
										@if (a.District) {
											<span>, {{ a.District }}</span>
										}
										@if (a.Province) {
											<span>, {{ a.Province }}</span>
										}
									</small>
								}
							</ng-template>
							<ng-template ng-option-tmp let-i="item" let-a="item.Address" let-search="searchTerm">
								@if (i) {
									<div>
										<div>
											<span [ngOptionHighlight]="search">{{ i.Name }}</span>
											@if (i.WorkPhone) {
												<span>
													|
													<small>
														<b [ngOptionHighlight]="search">{{ i.WorkPhone }}</b>
													</small></span
												>
											}
										</div>
										@if (a) {
											<small>
												@if (i.Code) {
													<b
														><span class="important" [ngOptionHighlight]="search">{{ i.Code }}</span></b
													>
												}
												@if (a.AddressLine1) {
													<span> | {{ a.AddressLine1 }}</span>
												}
												@if (a.Ward) {
													<span>, {{ a.Ward }}</span>
												}
												@if (a.District) {
													<span>, {{ a.District }}</span>
												}
												@if (a.Province) {
													<span>, {{ a.Province }}</span>
												}
												@if (a.AddressLine2 || a.Contact) {
													<br />
												}
												@if (a.AddressLine2) {
													<span>{{ a.AddressLine2 }}</span>
												}
												@if (a.Contact) {
													<span> | {{ a.Contact }}</span>
												}
												@if (a.Phone1) {
													<span> - {{ a.Phone1 }}</span>
												}
												@if (a.Phone2) {
													<span> - {{ a.Phone2 }}</span>
												}
											</small>
										}
									</div>
								}
							</ng-template>
							<ng-template ng-multi-label-tmp let-items="items" let-clear="clear">
								@for (i of items; track i.Id ?? i.Code ?? $index) {
									<ion-chip>
										<ion-label>{{ i.Name }}</ion-label>
										<ion-icon (click)="clear(i)" name="close-circle"></ion-icon>
									</ion-chip>
								}
							</ng-template>
						</ng-select>
					}
					@case ('select-branch') {
						<ng-select
							[searchFn]="searchShowAllChildren"
							[items]="field.items"
							(change)="trackChange(field.data)"
							[(ngModel)]="field.data.ValueObject"
							[readonly]="field.disabled"
							class="c-input no-check-dirty"
							[labelForId]="field.labelForId"
							[bindLabel]="field.bindLabel ? field.bindLabel : 'Name'"
							[bindValue]="field.bindValue"
							[virtualScroll]="true"
							appendTo="#ng-select-holder"
							placeholder="Chọn đơn vị..."
						>
							<ng-template ng-option-tmp let-i="item" let-search="searchTerm">
								@if (i) {
									<div>
										<div>
											@for (l of i.levels; track $index) {
												<span>&nbsp;&nbsp;&nbsp;</span>
											}
											<ion-text [color]="i.Type == 'Company' ? 'primary' : 'dark'" [ngOptionHighlight]="search">{{ i.Name }}</ion-text>
										</div>
									</div>
								}
							</ng-template>
						</ng-select>
					}
					@case ('select') {
						<ng-select
							[items]="field.items"
							(change)="trackChange(field.data)"
							[(ngModel)]="field.data.ValueObject"
							[readonly]="field.disabled"
							class="c-input no-check-dirty"
							[labelForId]="field.labelForId"
							[bindLabel]="field.bindLabel ? field.bindLabel : 'Name'"
							[bindValue]="field.bindValue"
						>
							<ng-template ng-option-tmp let-i="item" let-search="searchTerm">
								@if (i) {
									<div>
										<div>
											@for (l of i.levels; track $index) {
												<span>&nbsp;&nbsp;&nbsp;</span>
											}
											<ion-text [color]="i.Color || 'dark'" [ngOptionHighlight]="search">{{ i[field.bindLabel ? field.bindLabel : 'Name'] }}</ion-text>
										</div>
									</div>
								}
							</ng-template>
						</ng-select>
					}
					@case ('string') {
						<input
							[id]="field.labelForId"
							(change)="trackChange(field.data)"
							[(ngModel)]="field.data.ValueObject"
							[readonly]="field.disabled"
							class="c-input no-check-dirty"
							type="text"
						/>
					}
					@case ('number') {
						<input
							[id]="field.labelForId"
							(change)="trackChange(field.data)"
							[(ngModel)]="field.data.ValueObject"
							[readonly]="field.disabled"
							class="c-input no-check-dirty"
							type="number"
						/>
					}
					@case ('textarea') {
						<textarea
							[id]="field.labelForId"
							(change)="trackChange(field.data)"
							[(ngModel)]="field.data.ValueObject"
							[readonly]="field.disabled"
							class="c-input no-check-dirty"
							rows="3"
							type="textarea"
						></textarea>
					}
				}
				@if (field.type == 'toggle') {
					<ion-item class="ion-no-padding" lines="none">
						<ion-label class="ion-text-wrap">
							<label class="c-label" [attr.for]="field.labelForId">
								{{ field.label }}
								@if (field.data.ValueObject != null && !field.data._InheritedConfig) {
									<a (click)="reset(field)" class="clickable">[reset]</a>
								}
								@if (field.data._InheritedConfig) {
									<a (click)="field.showInherited = !field.showInherited" class="clickable">[Inherit]</a>
								}
							</label>
							@if (field.remark) {
								<p>{{ field.remark }}</p>
							}
						</ion-label>
						<ion-toggle
							[id]="field.labelForId"
							(click)="trackChange(field.data)"
							[(ngModel)]="field.data.ValueObject"
							[disabled]="field.disabled"
							slot="end"
							color="primary"
						></ion-toggle>
					</ion-item>
				}
				@if (field.showInherited && field.data._InheritedConfig) {
					<div style="opacity: 0.8; margin: 5px 0 32px 0px;">
						<label class="c-label"> Inherit from </label>
						<app-branch-breadcrumbs
							[maxItems]="3"
							[Id]="field.data._InheritedConfig.IDBranch"
							[Items]="field.data._InheritedConfig._Branches"
							class="c-input disable breadcrumbs"
						></app-branch-breadcrumbs>
					</div>
				}
			</div>
		}
	`,
	changeDetection: ChangeDetectionStrategy.Eager,
	standalone: false,
})
export class FieldControlComponent implements OnInit {
	@Input() field: any;
	@Output() onChange = new EventEmitter();

	constructor() {}

	ngOnInit() {}

	trackChange(data) {
		setTimeout(() => {
			this.onChange.emit(data);
		}, 1);
	}

	reset(field) {
		field.data.ValueObject = null;
		this.trackChange(field.data);
	}

	searchResultIdList = { term: '', ids: [] };
	searchShowAllChildren = (term: string, item: any) => {
		if (this.searchResultIdList.term != term) {
			this.searchResultIdList.term = term;
			this.searchResultIdList.ids = lib.searchTreeReturnId(this.field.items, term);
		}
		return this.searchResultIdList.ids.indexOf(item.Id) > -1;
	};
}
