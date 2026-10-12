import unittest
import base64
import tempfile
from pathlib import Path

from prepare import ROOT, callouts, csv_page, transform
import json


class CompatibilityTests(unittest.TestCase):
    def test_year_groups_cover_existing_course_folders_once(self):
        config = json.loads((ROOT / 'twiki.config.json').read_text())
        groups = config['site']['navigation']['grouping']['groups']
        assigned = [course for group in groups for course in group['courses']]
        folders = {file.name for file in (ROOT / 'src/content/cca').iterdir() if file.is_dir()}
        self.assertEqual(set(assigned), folders)
        self.assertEqual(len(assigned), len(folders))
        mapping = {course: group['label'] for group in groups for course in group['courses']}
        self.assertEqual(mapping['AP-Physics-1'], 'Freshman Year')
        self.assertEqual(mapping['Biology-1'], 'Senior Year')
        self.assertEqual(mapping['Geometry'], 'Grade 8')

    def test_nested_collapsible_callout_keeps_code_indentation(self):
        source = '!!! note "Outer"\n    Text\n\n    ???+ tip "Inner"\n        ```python\n        print("hello")\n        ```\n\nFollowing\n'
        converted = callouts(source)
        self.assertIn('> [!note] Outer\n> Text', converted)
        self.assertIn('> > [!tip]+ Inner\n> > ```python', converted)
        self.assertTrue(converted.endswith('Following\n'))

    def test_fenced_examples_are_not_converted(self):
        source = '```markdown\n!!! note "Example"\n    [Asset](/files/a.pdf)\n```\n'
        self.assertEqual(transform(source, 'course/index.md', {'course/index.md'}, {'a.pdf'}), source)

    def test_note_and_asset_links_resolve_from_nested_notes(self):
        source = '[Home](/)\n[Note](/course/other/)\n![Image](/files/course/a.png)\n<iframe src="/files/a.pdf#page=2"></iframe>\n'
        converted = transform(source, 'course/index.md', {'index.md', 'course/index.md', 'course/other/index.md'}, {'course/a.png', 'a.pdf'})
        self.assertIn('[Home](../index.md)', converted)
        self.assertIn('[Note](other/index.md)', converted)
        self.assertIn('![Image](a.png)', converted)
        self.assertIn('src="../a.pdf#page=2"', converted)

    def test_missing_attachment_fails_instead_of_silently_dropping_link(self):
        with self.assertRaisesRegex(ValueError, 'missing attachment'):
            transform('[Missing](/files/missing.pdf)', 'index.md', {'index.md'}, set())

    def test_legacy_display_math_line_break_is_normalized(self):
        source = '$$\nx = 1 ' + '\\' * 3 + '\n$$\n'
        converted = transform(source, 'index.md', {'index.md'}, set())
        self.assertEqual(converted, '$$\nx = 1 ' + '\\' * 2 + '\n$$\n')

    def test_csv_wrapper_preserves_original_bytes_and_escapes_cells(self):
        payload = b'name,value\r\n<script>,42\r\n'
        with tempfile.TemporaryDirectory() as directory:
            file = Path(directory) / 'data.csv'
            file.write_bytes(payload)
            page = csv_page(file)
        self.assertIn('data:text/csv;base64,' + base64.b64encode(payload).decode('ascii'), page)
        self.assertIn('&lt;script&gt;', page)
        self.assertIn('download="data.csv"', page)
        converted = transform('[Data](/files/data.csv)', 'course/index.md', {'course/index.md'}, {'data.csv'})
        self.assertEqual(converted, '[Data](../data.csv.html)')


if __name__ == '__main__':
    unittest.main()
