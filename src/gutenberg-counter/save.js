import { useBlockProps } from "@wordpress/block-editor";

export default function save({ attributes }) {
	const { counter } = attributes;

	return (
		<div {...useBlockProps.save()}>
			<div className="counter-wrapper ">
				<button className="counter-minus">-</button>
				<span className="counter-value">{counter}</span>
				<button className="counter-plus">+</button>
			</div>
		</div>
	);
}
