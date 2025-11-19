import { __ } from "@wordpress/i18n";
import { useBlockProps } from "@wordpress/block-editor";
import "./editor.scss";
export default function Edit({ attributes, setAttributes }) {
	const { counter } = attributes;

	return (
		<div {...useBlockProps()}>
			<div className="counter-wrapper ">
				<button onClick={() => setAttributes({ counter: counter - 1 })}>
					-
				</button>
				<span>{counter}</span>
				<button onClick={() => setAttributes({ counter: counter + 1 })}>
					+
				</button>
			</div>
		</div>
	);
}
