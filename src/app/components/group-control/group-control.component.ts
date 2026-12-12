import { Component, EventEmitter, Input, OnInit, Output, ChangeDetectionStrategy } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';
import { NavController } from '@ionic/angular/lazy';

@Component({
	selector: 'app-group-control',
	templateUrl: './group-control.component.html',
	changeDetection: ChangeDetectionStrategy.Eager,
	standalone: false,
})
export class GroupControlComponent implements OnInit {
	@Input() title;
	@Input() code;
	@Input() hideBorder;
	@Input() fields: any[] = [];
	@Output() onChange = new EventEmitter();

	constructor(
		public router: Router,
		public navCtrl: NavController
	) {}

	ngOnInit() {}
	viewConfig() {
		let navigationExtras: NavigationExtras = {
			state: this.fields.map((c) => c.Code),
		};
		const url = this.code ? `/config-grid/${this.code}` : '/config-grid';
		this.nav(url, 'forward', navigationExtras);
	}
	trackChange(data) {
		this.onChange.emit(data);
	}
	nav(URL, direction = 'forward', data = null) {
		event?.preventDefault();
		event?.stopPropagation();

		if (direction == 'forward') {
			if (data) {
				this.navCtrl.navigateForward(URL, data);
			} else {
				this.navCtrl.navigateForward(URL);
			}
		} else if (direction == 'back') {
			this.navCtrl.navigateBack(URL);
		} else {
			const url = Array.isArray(URL) ? URL[0] : URL;
			this.router.navigateByUrl(url, { replaceUrl: true });
		}
	}
}
