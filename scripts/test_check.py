import unittest

from check import release_notes


class ReleaseTests(unittest.TestCase):
    log = "## [Unreleased]\nnext\n## [0.1.0] - 2026-01-01\nfirst\n## [Older]\nold"

    def test_extract_one_section(self):
        self.assertEqual(release_notes("0.1.0", "v0.1.0", self.log), "first")

    def test_invalid_release(self):
        for tag, log in [("v0.2.0", self.log), ("v0.1.0", ""),
                         ("v0.1.0", self.log * 2), ("v0.1.0", self.log.replace("first", ""))]:
            with self.assertRaises(SystemExit):
                release_notes("0.1.0", tag, log)
