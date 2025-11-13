What is List Virtualization?

Imagine you have a list of 10,000 items.

if you are trying to render them all at once using:

{items.map(item => <ListItem key={item.id} data={item} />)}

-- React will create 10,000 DOM nodes.

That's extremely slow __ both for rendering and scrolling.

How Virtualization solves this?

Virtualization or Windowing means:

Only render items currently visible in the viewport -- plus a small buffer above and below.

So even if you have 10,000 items, you might ony render, say, 20 at a time, and reuse the same DOM elements as the user scrolls.

How React Virtualized works:-

React Virtualized is a library by Brian Vaughan (React Core team) that provides components like:

<List /> -- for vertically scrolling lists
<Grid /> -- for 2D grids (rows & columns)
<CellMeasurer> -- for dynamically sized cells
<AutoSizer /> -- automatically detects container size

These components work by:-

1) Measuring the scroll position of a container.
2) Calculating which list items are currently visible.
3) Rendering only those items into the DOM.
4) Recycling DOM nodes as you scroll.

Key props that will be used in these components:-

width            -- Width of the list container
height           -- Visible height of the list (viewport)
rowCount         -- Total number of rows (items)
rowHeight        -- Fixed or function returning height of each row
rowRenderer      -- Function to render each visible row
overscanRowCount -- Number of extra rows rendered for smooth scrolling

What is Autosizer ?

The Autosizer component automatically measures the width and height of its parent container and passes those values to its child component.

This is super helpful because many react-virtualized components — like List, Grid, or Table — require explicit width and height to render correctly.

Instead of hardcoding pixel values (like height={400} and width={800}), you wrap the component with AutoSizer — and it automatically adjusts when the container size changes (like on window resize or layout change).