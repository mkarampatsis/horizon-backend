import { Injectable } from '@nestjs/common';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

@Injectable()
export class ConverionsVtpService {
   async convertVtp(
    inputPath: string,
    outputDir: string,
    crs: string,
    resolution = 1
  ) {
    const python = process.env.PYTHON_PATH ?? 'python';

    const script = process.env.CONVERTER_PATH
      ?? 'converter/convert_vtp.py';

    const { stdout } = await execFileAsync(
      python,
      [
        script,
        '--input', inputPath,
        '--output', outputDir,
        '--crs', crs,
        '--resolution', String(resolution)
      ],
      {
        maxBuffer: 1024 * 1024,
        timeout: 300_000
      }
    );

    return JSON.parse(stdout);
  }
}
