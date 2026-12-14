"""
Dump a scene's compositor node graph: node names/types/mute state and every
link between them. Run this before trusting render_tiles.py's defaults
(GLOBAL_EFFECT_NODE_TYPES, the Render-Layers-Image redirect) on a new file —
it tells you exactly what the tile/composite split will mute, un-mute, and
rewire.

Usage:
    blender -b file.blend -P inspect_compositor.py
"""

import bpy


def main():
    for scene in bpy.data.scenes:
        node_tree = getattr(scene, "compositing_node_group", None) or getattr(scene, "node_tree", None)
        print(f"=== scene: {scene.name} use_nodes={scene.use_nodes} ===")
        if node_tree is None:
            print("  (no compositor node tree)")
            continue

        print(f"  node tree: {node_tree.name!r}")
        for node in node_tree.nodes:
            info = f"  node name={node.name!r} type={node.type} mute={node.mute}"
            if node.type == "IMAGE":
                img = getattr(node, "image", None)
                info += f" image={img.name if img else None}"
            print(info)

        print("  links:")
        for link in node_tree.links:
            print(
                f"    {link.from_node.name}.{link.from_socket.name!r} -> "
                f"{link.to_node.name}.{link.to_socket.name!r} (muted={link.is_muted})"
            )


if __name__ == "__main__":
    main()
