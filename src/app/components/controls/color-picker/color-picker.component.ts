import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ChangeDetectionStrategy } from '@angular/core';

@Component({
	selector: 'app-color-picker',
	templateUrl: './color-picker.component.html',
	styleUrls: ['./color-picker.component.scss'],
	changeDetection: ChangeDetectionStrategy.Eager,
	standalone: false,
})
export class ColorPickerComponent implements OnInit, OnChanges {
	@Input() color: string;
	/** When true, first swatch clears color (Code ''). Used by Accent picker. */
	@Input() allowNone = false;

	items = [
		{ Code: 'primary', Name: 'Primary' },
		{ Code: 'secondary', Name: 'Secondary' },
		{ Code: 'tertiary', Name: 'Tertiary' },

		{ Code: 'success', Name: 'Success' },
		{ Code: 'warning', Name: 'Warning' },
		{ Code: 'danger', Name: 'Danger' },

		{ Code: 'red', Name: 'Red' },
		{ Code: 'pink', Name: 'Pink' },
		{ Code: 'purple', Name: 'Purple' },

		{ Code: 'blue', Name: 'Blue' },
		{ Code: 'bluegreen', Name: 'Bluegreen' },

		{ Code: 'dark', Name: 'Dark' },
		{ Code: 'medium', Name: 'Medium' },
		{ Code: 'light', Name: 'Light' },
	];

	/** Stable reference for *ngFor — rebuilt only when allowNone changes. */
	palette: { Code: string; Name: string }[] = this.items;

	constructor() {}

	ngOnInit() {
		this.rebuildPalette();
	}

	ngOnChanges(changes: SimpleChanges) {
		if (changes['allowNone']) {
			this.rebuildPalette();
		}
	}

	private rebuildPalette() {
		this.palette = this.allowNone ? [{ Code: '', Name: 'No color' }, ...this.items] : this.items;
	}

	@Output() selected = new EventEmitter();
	onSelected(event) {
		this.selected.emit(event);
	}

	segmentView = 's1';
	segmentChanged(ev: any) {
		this.segmentView = ev.detail.value;
	}
}
