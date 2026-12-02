# Permutation Cards

![](project_image.png)

This is a small local website I made in March 2026, which generates a full set of permutation cards. The cards can be chained into a continuous line of permutations.

These cards can be helpful for visualizing permutations when you're doing some work with them, or if you want to invent some kind of card chaining game (I'm sure there's something fun hidden in there).

Element visibility is chosen depending on print mode. You can either print just the front sides, or print them touching the back side. It's aligned so you can just fold them over carefully and run them through a laminator.

## Customizability

The config sidebar gives a lot of creative control. You can choose
- the amount of elements and their colors.
- whether or not you want your card to be symmetric.
- removal of permutations that can be reached by rotating already existing cards (symmetric only).
- card size (zoom level).
- permutation labelling style.
- whether to show/print the backside.

What's currently not planned to be customizable is the backside and the card label font.

## Generated SVGs

The cards themselves are SVG, but they're not independent elements. Due to the similarity of the individual card components, they have been defined separately somewhere else in the HTML file, while each card simply references them:

```html
<!-- invisible storage element -->
<svg style="visibility: hidden; position: absolute;" xmlns="http://www.w3.org/2000/svg" width="0" height="0" viewbox="0 0 1 1" version="1.0">
	<defs>
		<g id="card_background">
			<!-- static part that every card shares -->
		</g>
		<!-- colors, shapes, groups. each with its own unique id="" -->
	</defs>
</svg>

<!-- visible svg that makes use (hah, literally!) of the elements above, by using their defined ids. -->
<svg xmlns="http://www.w3.org/2000/svg" width="100" height="140" viewbox="0 0 100 140" version="1.0">
	<use href="#card_background" />
	<!-- pre-defined line shapes with pre-defined color gradients -->
</svg>
```

## Future Ideas

- I'd like to generate a backside that contains as many dots as the card's degree. 
	- Implemented as an even permutation circle (with an optional extra unaffected dot in the center), for symmetry.
	- That way, it's immadiately clear, which "universe" the card belongs to.